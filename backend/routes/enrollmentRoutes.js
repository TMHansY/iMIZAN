import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  applyToCourse,
  getMyEnrollments,
  getEnrollmentsForCourse,
  getPendingEnrollmentCourses,
  approveEnrollment,
  rejectEnrollment,
  changeEnrollmentSection,
  bulkChangeEnrollmentSection,
} from "../controllers/enrollmentController.js";

const enrollmentRoutes = express.Router();

enrollmentRoutes.use(protect);

enrollmentRoutes.post("/", applyToCourse);
enrollmentRoutes.get("/mine", getMyEnrollments);
enrollmentRoutes.get("/pending-courses", getPendingEnrollmentCourses);
enrollmentRoutes.get("/course/:courseId", getEnrollmentsForCourse);
enrollmentRoutes.put("/:id/approve", approveEnrollment);
enrollmentRoutes.put("/:id/reject", rejectEnrollment);
enrollmentRoutes.put("/:id/section", changeEnrollmentSection);
enrollmentRoutes.put("/course/:courseId/section", bulkChangeEnrollmentSection);

export default enrollmentRoutes;
