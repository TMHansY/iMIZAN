import asyncHandler from "express-async-handler";
import Enrollment from "../models/enrollmentModel.js";
import Course from "../models/courseModel.js";
import { notifyAdminOfEnrollment } from "../utils/telegramNotifications.js";

const isCourseLecturer = (course, user) =>
  course.lecturer && course.lecturer.toString() === user._id.toString();

// @desc    Student applies to join a course
// @route   POST /api/enrollments
// @access  Private (Student only)
const applyToCourse = asyncHandler(async (req, res) => {
  if (req.user.role !== "student") {
    res.status(403);
    throw new Error("Only students can apply to courses");
  }

  const { courseId, sectionId } = req.body;

  const course = await Course.findOne({ courseId });
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }
  if (course.isHidden || course.hideFromEveryone) {
    const existingEnrollment = await Enrollment.exists({ courseId, student: req.user._id });
    if (!existingEnrollment) {
      res.status(404);
      throw new Error("Course not found");
    }
  }
  const section = course.sections.find((item) => item.sectionId === sectionId);
  if (!section) {
    res.status(400);
    throw new Error("Choose a valid section for this course");
  }
  const existing = await Enrollment.findOne({ courseId, student: req.user._id });
  if (existing) {
    if (existing.status === "pending" || existing.status === "approved") {
      res.status(400);
      throw new Error(
        existing.status === "pending"
          ? "You already have a pending application for this course"
          : "You are already enrolled in this course",
      );
    }
  }

  const enrolledCount = await Enrollment.countDocuments({ courseId, sectionId, status: "approved" });
  if (enrolledCount >= section.studentLimit) {
    res.status(400);
    throw new Error(`Section ${section.name} is full. Choose another section.`);
  }

  let enrollment;
  if (existing?.status === "rejected") {
    existing.sectionId = sectionId;
    existing.status = "pending";
    enrollment = await existing.save();
  } else {
    enrollment = await Enrollment.create({
      courseId,
      sectionId,
      student: req.user._id,
      status: "pending",
    });
  }

  void notifyAdminOfEnrollment({ student: req.user, course, section });

  res.status(201).json(enrollment);
});

// @desc    Get the current student's own enrollments (all statuses)
// @route   GET /api/enrollments/mine
// @access  Private (Student only)
const getMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ student: req.user._id });
  const courseIds = [...new Set(enrollments.map((enrollment) => enrollment.courseId))];
  const hiddenCourses = await Course.find({ courseId: { $in: courseIds }, hideFromEveryone: true }).select("courseId");
  const hiddenCourseIds = new Set(hiddenCourses.map((course) => course.courseId));
  res.status(200).json(enrollments.filter((enrollment) => !hiddenCourseIds.has(enrollment.courseId)));
});

// @desc    Get all enrollments (all statuses) for a course the lecturer owns or admin manages
// @route   GET /api/enrollments/course/:courseId
// @access  Private (Lecturer only, must own the course)
const getEnrollmentsForCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  const course = await Course.findOne({ courseId });
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }

  if (req.user.role !== "admin" && !isCourseLecturer(course, req.user)) {
    res.status(403);
    throw new Error("Not authorized to view enrollments for this course");
  }

  const enrollments = await Enrollment.find({ courseId })
    .populate("student", "name email idNumber")
    .sort({ createdAt: -1 });

  res.status(200).json(enrollments);
});

// @desc    Get pending enrollment counts for courses the user can manage
// @route   GET /api/enrollments/pending-courses
// @access  Private (Admin or Lecturer)
const getPendingEnrollmentCourses = asyncHandler(async (req, res) => {
  if (!["admin", "lecturer"].includes(req.user.role)) {
    res.status(403);
    throw new Error("Not authorized");
  }

  const counts = await Enrollment.aggregate([
    { $match: { status: "pending" } },
    { $group: { _id: "$courseId", pendingCount: { $sum: 1 } } },
  ]);

  const courseIds = counts.map((item) => item._id);
  const courses = await Course.find(
    req.user.role === "admin"
      ? { courseId: { $in: courseIds } }
      : { courseId: { $in: courseIds }, lecturer: req.user._id },
  ).select("courseId");
  const manageableCourseIds = new Set(courses.map((course) => course.courseId));

  res.status(200).json(
    counts
      .filter((item) => manageableCourseIds.has(item._id))
      .map((item) => ({ courseId: item._id, pendingCount: item.pendingCount })),
  );
});

// @desc    Approve a student's enrollment application
// @route   PUT /api/enrollments/:id/approve
// @access  Private (Lecturer only, must own the course)
const approveEnrollment = asyncHandler(async (req, res) => {
  const enrollment = await Enrollment.findById(req.params.id);
  if (!enrollment) {
    res.status(404);
    throw new Error("Enrollment not found");
  }

  const course = await Course.findOne({ courseId: enrollment.courseId });
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }

  if (req.user.role !== "admin" && !isCourseLecturer(course, req.user)) {
    res.status(403);
    throw new Error("Not authorized to manage enrollments for this course");
  }

  const section = course.sections.find((item) => item.sectionId === enrollment.sectionId);
  if (!section) { res.status(400); throw new Error("The selected section is no longer available. Reassign the student before approving."); }
  const approvedCount = await Enrollment.countDocuments({
    courseId: course.courseId,
    sectionId: enrollment.sectionId,
    status: "approved",
  });

  if (approvedCount >= section.studentLimit) {
    res.status(400);
    throw new Error(
      `Section ${section.name} is at its student limit (${section.studentLimit}). Reassign a student or ask an admin to increase the limit.`
    );
  }

  enrollment.status = "approved";
  await enrollment.save();

  res.status(200).json(enrollment);
});

const changeEnrollmentSection = asyncHandler(async (req, res) => {
  const enrollment = await Enrollment.findById(req.params.id);
  if (!enrollment) { res.status(404); throw new Error("Enrollment not found"); }
  const course = await Course.findOne({ courseId: enrollment.courseId });
  if (!course) { res.status(404); throw new Error("Course not found"); }
  if (req.user.role !== "admin" && !isCourseLecturer(course, req.user)) { res.status(403); throw new Error("Not authorized to manage enrollments for this course"); }
  const section = course.sections.find((item) => item.sectionId === req.body.sectionId);
  if (!section) { res.status(400); throw new Error("Choose a valid section for this course"); }
  if (enrollment.status === "approved") {
    const count = await Enrollment.countDocuments({ courseId: course.courseId, sectionId: section.sectionId, status: "approved", _id: { $ne: enrollment._id } });
    if (count >= section.studentLimit) { res.status(400); throw new Error(`Section ${section.name} is at its student limit (${section.studentLimit})`); }
  }
  enrollment.sectionId = section.sectionId;
  await enrollment.save();
  res.json(enrollment);
});

const bulkChangeEnrollmentSection = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ courseId: req.params.courseId });
  if (!course) { res.status(404); throw new Error("Course not found"); }
  if (req.user.role !== "admin" && !isCourseLecturer(course, req.user)) { res.status(403); throw new Error("Not authorized to manage enrollments for this course"); }
  const { sectionId, enrollmentIds } = req.body;
  if (!Array.isArray(enrollmentIds) || enrollmentIds.length === 0 || enrollmentIds.some((id) => typeof id !== "string")) {
    res.status(400); throw new Error("Select at least one student");
  }
  const section = course.sections.find((item) => item.sectionId === sectionId);
  if (!section) { res.status(400); throw new Error("Choose a valid section for this course"); }
  const ids = [...new Set(enrollmentIds)];
  const selected = await Enrollment.find({ _id: { $in: ids }, courseId: course.courseId });
  if (selected.length !== ids.length) { res.status(400); throw new Error("Some selected students are not enrolled in this course. Refresh and try again."); }
  const movingApproved = selected.filter((item) => item.status === "approved").length;
  if (movingApproved) {
    const alreadyInTarget = await Enrollment.countDocuments({ courseId: course.courseId, sectionId: section.sectionId, status: "approved", _id: { $nin: ids } });
    if (alreadyInTarget + movingApproved > section.studentLimit) {
      res.status(400); throw new Error(`Section ${section.name} has only ${Math.max(0, section.studentLimit - alreadyInTarget)} place(s) available`);
    }
  }
  await Enrollment.updateMany({ _id: { $in: ids }, courseId: course.courseId }, { $set: { sectionId: section.sectionId } });
  res.json({ updatedCount: ids.length, sectionId: section.sectionId });
});

// @desc    Reject a student's enrollment application
// @route   PUT /api/enrollments/:id/reject
// @access  Private (Lecturer only, must own the course)
const rejectEnrollment = asyncHandler(async (req, res) => {
  const enrollment = await Enrollment.findById(req.params.id);
  if (!enrollment) {
    res.status(404);
    throw new Error("Enrollment not found");
  }

  const course = await Course.findOne({ courseId: enrollment.courseId });
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }

  if (req.user.role !== "admin" && !isCourseLecturer(course, req.user)) {
    res.status(403);
    throw new Error("Not authorized to manage enrollments for this course");
  }

  enrollment.status = "rejected";
  await enrollment.save();

  res.status(200).json(enrollment);
});

export { applyToCourse, getMyEnrollments, getEnrollmentsForCourse, getPendingEnrollmentCourses, approveEnrollment, rejectEnrollment, changeEnrollmentSection, bulkChangeEnrollmentSection };
