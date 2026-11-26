// Centralized project screenshot & cover image configuration.
// Real screenshots are stored under /public/assets/aistudio/ and served from /assets/aistudio/.
// Update the entries below whenever new screenshots are added.

export const projectImages = {
  medibook: {
    // No screenshots uploaded yet for MediBook.
    // Place screenshots in /public/assets/aistudio/ (or /public/projects/medibook/) and update paths here.
    cover: '',
    gallery: [],
  },
  techstore: {
    cover: '/assets/aistudio/TechStore_cover_a354dacc.png',
    gallery: [
      {
        src: '/assets/aistudio/TechStore_cover_a354dacc.png',
        caption: 'TechStore — Overview & Storefront Showcase',
      },
      {
        src: '/assets/aistudio/techstore-01_33e432d0.png',
        caption: 'Landing Page & Featured Products',
      },
      {
        src: '/assets/aistudio/techstore-02_0599827c.png',
        caption: 'Product Catalog with Category & Price Filters',
      },
      {
        src: '/assets/aistudio/techstore-03_23d7d31a.png',
        caption: 'Product Details & Stock Availability',
      },
      {
        src: '/assets/aistudio/techstore-04_56ef39d9.png',
        caption: 'Shopping Cart & Quantity Controls',
      },
      {
        src: '/assets/aistudio/techstore-05_89439040.png',
        caption: 'Checkout & Order Summary',
      },
    ],
  },
  edumanage: {
    cover: '/assets/aistudio/EduManage_cover_d9bd1003.png',
    gallery: [
      {
        src: '/assets/aistudio/EduManage_cover_d9bd1003.png',
        caption: 'EduManage — Platform Overview',
      },
      {
        src: '/assets/aistudio/edumanage-01_68b504ea.png',
        caption: 'Admin Overview Dashboard',
      },
      {
        src: '/assets/aistudio/edumanage-02_a9577cc7.png',
        caption: 'Attendance Records & Status Filtering',
      },
      {
        src: '/assets/aistudio/edumanage-03_a801b1b9.png',
        caption: 'Teaching Assignments (Teachers, Classes & Subjects)',
      },
      {
        src: '/assets/aistudio/edumanage-04_19c19ed2.png',
        caption: 'Students Directory',
      },
      {
        src: '/assets/aistudio/edumanage-05_2283421c.png',
        caption: 'Teachers Directory',
      },
    ],
  },
  physiocare: {
    cover: '/assets/aistudio/PhysioCare_cover_f515dbc6.png',
    gallery: [
      {
        src: '/assets/aistudio/PhysioCare_cover_f515dbc6.png',
        caption: 'PhysioCare — Clinic Management Showcase',
      },
      {
        src: '/assets/aistudio/physioCare-01_b7878fc2.png',
        caption: 'Practice Overview Dashboard & Session Analytics',
      },
      {
        src: '/assets/aistudio/physioCare-02_fed781d6.png',
        caption: 'Revenue Analysis & Reports',
      },
      {
        src: '/assets/aistudio/physioCare-03_44a0105e.png',
        caption: 'Patients Directory & Medical Diagnosis',
      },
      {
        src: '/assets/aistudio/physioCare-04_21ed75b9.png',
        caption: 'Payments & Receipt Tracking',
      },
      {
        src: '/assets/aistudio/physioCare-05_1fe317f9.png',
        caption: 'Therapy Sessions Scheduling',
      },
    ],
  },
};
