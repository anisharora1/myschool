export const TODO_CONFIRM = 'TODO_CONFIRM';

export const site = {
  name: 'MY SCHOOL Benipatti',
  shortName: 'MY SCHOOL',
  locationShort: 'Benipatti',
  grades: 'Pre-Nursery to Class 8',
  medium: 'English',
  tagline:
    'Quality English-medium education from Pre-Nursery to Class 8 in Benipatti. Contact us or visit us today for admissions information.',
  phone: '+917079606060',
  phoneDisplay: '(+91) 7079606060',
  whatsappNumber: '917079606060',
  whatsappDefaultMessage: 'Hello, I want to know more about your school',
  email: 'myschoolbenipatti6@gmail.com',
  address: {
    street: 'Sansari Pokhar',
    city: 'Benipatti',
    state: 'Bihar',
    postalCode: '847223',
    country: 'India',
    full: 'Sansari Pokhar, Benipatti, Bihar 847223',
  },
  hours: "09:00 AM to 05:00 PM",
  social: {
    facebook: 'https://www.facebook.com/share/19i2VKmiWh/',
    // Previous link pointed to a personal account (pankajjha.kyc); confirm the school's own Instagram URL.
    instagram: 'https://www.instagram.com/myschoolbenipatti/',
    youtube: 'https://youtube.com/@myschoolbenipatti-c9z',
  },
  stats: {
    totalStudents: TODO_CONFIRM,
    yearsExperience: TODO_CONFIRM,
    totalAchievements: TODO_CONFIRM,
    positiveReviews: TODO_CONFIRM,
  },
  admissions: {
    academicYear: '2027-2028',
    grades: 'Pre-Nursery to Class 8',
    feeStructure: TODO_CONFIRM,
    importantDates: TODO_CONFIRM,
    requiredDocuments: TODO_CONFIRM,
    ageCriteria: TODO_CONFIRM,
    steps: [
      {
        step: '01',
        title: 'Enquire or Visit Campus',
        description: `Reach out by phone, WhatsApp, or visit ${'Sansari Pokhar, Benipatti'} to discuss your child's class.`,
      },
      {
        step: '02',
        title: 'Application & Interaction',
        description: `Complete the admission form and student/parent interaction (${TODO_CONFIRM}).`,
      },
      {
        step: '03',
        title: 'Document Verification',
        description: `Submit the required student and guardian documents (${TODO_CONFIRM}).`,
      },
      {
        step: '04',
        title: 'Seat Confirmation',
        description: `Complete fee formalities (${TODO_CONFIRM}) to confirm admission for ${'2026-2027'}.`,
      },
    ],
    eligibilityByClass: [
      { className: 'Pre-Nursery', ageCriteria: TODO_CONFIRM, details: TODO_CONFIRM },
      { className: 'Nursery', ageCriteria: TODO_CONFIRM, details: TODO_CONFIRM },
      { className: 'LKG & UKG', ageCriteria: TODO_CONFIRM, details: TODO_CONFIRM },
      { className: 'Class 1 to 5', ageCriteria: TODO_CONFIRM, details: TODO_CONFIRM },
      { className: 'Class 6 to 8', ageCriteria: TODO_CONFIRM, details: TODO_CONFIRM },
    ],
  },
  faqs: [
    {
      question: 'Which classes are offered at MY SCHOOL Benipatti?',
      answer:
        'MY SCHOOL Benipatti offers classes from Pre-Nursery to Class 8 in English medium.',
    },
    {
      question: 'Where is the school campus located?',
      answer:
        'Our campus is located at Sansari Pokhar, Benipatti, Bihar 847223.',
    },
    {
      question: 'What are the school timings and fee structure?',
      answer: `School timings: ${TODO_CONFIRM}. Fee structure: ${TODO_CONFIRM}. Please call (+91) 7079606060 or message us on WhatsApp for current details.`,
    },
    {
      question: 'What documents are needed for admission?',
      answer: `Required documents: ${TODO_CONFIRM}. Our school office will guide you with the exact checklist during enquiry.`,
    },
    {
      question: 'How can parents enquire or book a campus visit?',
      answer:
        'You can call (+91) 7079606060, message us on WhatsApp, email myschoolbenipatti6@gmail.com, or submit the enquiry form on our Contact page.',
    },
  ],
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Academics', to: '/academics' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Science Exhibition 2026', to: '/science-exhibition-2026' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export const isConfirmedValue = (value) =>
  typeof value === 'string' && value.trim() !== '' && !value.includes(TODO_CONFIRM);
