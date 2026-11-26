import { projectImages } from './projectImages.js';

export const projects = [
  {
    id: 'medibook',
    title: 'MediBook',
    subtitle: 'Clinic Booking & Payment Platform',
    category: 'Backend & Full-Stack',
    shortDescription:
      'Clinic appointment booking platform backend with authentication, scheduling, and payment workflows.',
    detailedDescription:
      'A clinic appointment booking platform designed around Patient, Doctor, and Admin roles. The backend architecture covers user authentication, doctor profiles and medical specialties, slot availability, appointment booking, payment workflows, and notifications.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    features: [
      'User registration, login, and JWT-protected authentication endpoints',
      'Role-based workflows for Patient, Doctor, and Admin accounts',
      'Doctor profiles organized by specialty and real-time slot availability',
      'End-to-end appointment booking, payment handling, and notifications',
    ],
    contribution:
      'Independently designed the initial backend architecture, built and tested core Mongoose data models, implemented JWT authentication endpoints, and explored MongoDB query efficiency through experiments with cursors, filtering, pagination, projections, and memory usage.',
    coverImage: projectImages.medibook.cover,
    screenshots: projectImages.medibook.gallery,
    // Add real MediBook repository and deployment links when ready
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'techstore',
    title: 'TechStore',
    subtitle: 'E-Commerce Platform',
    category: 'Full-Stack E-Commerce',
    shortDescription:
      'Full-stack e-commerce web application with customer storefront, cart, checkout, and admin management.',
    detailedDescription:
      'A full-stack e-commerce application built with customer and admin workflows. Customers can browse products by category, search and filter by price range, inspect stock levels, manage a shopping cart, and place orders, while administrators manage products, categories, and order statuses.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
    features: [
      'Product catalog with category navigation, search, sorting, and price filtering',
      'Product detail views displaying live stock availability and pricing',
      'Persistent shopping cart with quantity updates and shipping checkout flow',
      'Customer order tracking and admin panel for products, categories, and order status updates',
    ],
    contribution:
      'Built the full-stack e-commerce application implementing customer and admin roles, authentication, product and category management, shopping cart logic, and order-status management.',
    coverImage: projectImages.techstore.cover,
    screenshots: projectImages.techstore.gallery,
    githubUrl: 'https://github.com/Fod88/TechStore2',
    liveUrl: 'https://tech-store2-exzf.vercel.app/',
  },
  {
    id: 'edumanage',
    title: 'EduManage',
    subtitle: 'School Management System',
    category: 'Full-Stack / Backend System',
    shortDescription:
      'Role-based school management system for administrators, teachers, and students.',
    detailedDescription:
      'A role-based school management platform supporting administrators, teachers, and students. Includes a centralized overview dashboard, student and teacher directories, class and subject configuration, teaching assignments, and filterable daily attendance records.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
    features: [
      'Role-based access structure for administrators, teachers, and students',
      'Overview dashboard summarizing active students, teachers, classes, and attendance',
      'Student and teacher directories with search and status filters',
      'Teaching assignments connecting teachers, classes, and subjects with attendance tracking',
    ],
    contribution:
      'Designed and implemented the school management backend and role-based workflows covering user roles, classes, subjects, teaching assignments, and attendance recording.',
    coverImage: projectImages.edumanage.cover,
    screenshots: projectImages.edumanage.gallery,
    githubUrl: 'https://github.com/Fod88/EduManage',
    liveUrl: 'https://edu-manage-p2vp-tawny.vercel.app/login',
  },
  {
    id: 'physiocare',
    title: 'PhysioCare',
    subtitle: 'Physiotherapy Clinic Management Frontend',
    category: 'Frontend UI & Responsive Web',
    shortDescription:
      'Responsive physiotherapy clinic management frontend with patient, session, payment, and report views.',
    detailedDescription:
      'A responsive clinic management frontend for a physiotherapy service. Built with reusable React components, featuring a practice overview dashboard, patient medical records, therapy session scheduling with status filters, payment tracking, and revenue analysis reports.',
    technologies: ['React', 'TypeScript', 'Bootstrap', 'HTML', 'CSS'],
    features: [
      'Practice overview dashboard with 7-day session charts and status breakdown',
      'Patient directory tracking diagnosis, contact details, and settled balances',
      'Therapy session scheduling with Pending, Completed, and Cancelled filters',
      'Payment tracking and revenue analysis reports with date/patient filters',
    ],
    contribution:
      'Developed the responsive clinic-management frontend with reusable UI components, multi-view navigation, data tables, and interactive dashboard views structured for backend API integration.',
    coverImage: projectImages.physiocare.cover,
    screenshots: projectImages.physiocare.gallery,
    githubUrl: 'https://github.com/Fod88/PhysioCare-Management-System',
    liveUrl: 'https://physiocare-ten.vercel.app/#/',
  },
];
