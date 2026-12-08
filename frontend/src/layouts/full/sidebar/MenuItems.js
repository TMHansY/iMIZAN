import {
  IconCopy,
  IconLayoutDashboard,
  IconLogin,
  IconMoodHappy,
  IconTypography,
  IconUserPlus,
  IconShieldCheck,
  IconFlag,
} from '@tabler/icons-react';

import { uniqueId } from 'lodash';

const Menuitems = [
  {
    navlabel: true,
    subheader: 'Home',
  },

  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconLayoutDashboard,
    href: '/dashboard',
  },
  {
    navlabel: true,
    subheader: 'Student',
  },
  {
    id: uniqueId(),
    title: 'Exams',
    icon: IconTypography,
    href: '/exam',
  },
  {
    id: uniqueId(),
    title: 'Result',
    icon: IconCopy,
    href: '/result',
  },
  {
    id: uniqueId(),
    title: 'Courses',
    icon: IconLayoutDashboard,
    href: '/courses',
  },
  {
    navlabel: true,
    subheader: 'Lecturer',
  },
  {
    id: uniqueId(),
    title: 'Create Exam',
    icon: IconMoodHappy,
    href: '/create-exam',
  },
  {
    id: uniqueId(),
    title: 'Add Questions',
    icon: IconLogin,
    href: '/add-questions',
  },
  {
    id: uniqueId(),
    title: 'Course Enrollments',
    icon: IconUserPlus,
    href: '/course-enrollments',
  },
  {
    id: uniqueId(),
    title: 'Exam Logs',
    icon: IconFlag,
    href: '/exam-log',
  },
  {
    navlabel: true,
    subheader: 'Admin',
  },
  {
    id: uniqueId(),
    title: 'Pending Approvals',
    icon: IconShieldCheck,
    href: '/admin/approvals',
  },
  {
    id: uniqueId(),
    title: 'Account Management',
    icon: IconShieldCheck,
    href: '/admin/accounts',
  },
  {
    id: uniqueId(),
    title: 'System Stats',
    icon: IconShieldCheck,
    href: '/admin/stats',
  },
  {
    id: uniqueId(),
    title: 'Course Management',
    icon: IconShieldCheck,
    href: '/admin/courses',
  },
  {
    id: uniqueId(),
    title: 'Course Enrollments',
    icon: IconUserPlus,
    href: '/admin/enrollments',
  },
];

export default Menuitems;
