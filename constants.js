/* ===================================
   Constants & Configuration
   Chakali Narendra - Portfolio
   =================================== */

// ===================================
// PERSONAL INFORMATION
// ===================================
const PERSONAL_INFO = {
   name: 'Chakali Narendra',
   role: 'Full Stack Java Developer',
   email: 'chakalinarendra527@gmail.com',
   phone: '+91 7013665608',
   location: 'Bengaluru, India',
   github: 'https://github.com/chakali-narendra',
   linkedin: 'https://www.linkedin.com/in/chakali-narendra-616a652a4/',
   twitter: 'https://x.com/call_me_nari_',
   instagram: 'https://www.instagram.com/_lovely_narendra_',
   facebook: 'https://www.facebook.com/share/1Wx6PQfEw6/',
   resumeLink: 'Narendra_Resume.pdf',
   profilePic: 'images/profile.png',
   greeting: "Hello, I'm",
   description: `Motivated Software Development Graduate seeking an entry-level position in a reputable organization. 
        Excellent communicator with a keen eye for detail. Adaptable and capable of thriving in diverse 
        environments while effectively managing multiple priorities with a positive attitude.`
};

// ===================================
// TYPING ANIMATION TEXTS
// ===================================
const TYPING_TEXTS = [
   'Full Stack Java Developer',
   'Backend Developer',
   'Frontend Enthusiast',
   'Problem Solver',
   'Tech Enthusiast'
];

// ===================================
// PROJECTS DATA
// ===================================
const PROJECTS = [
   {
      id: 1,
      title: 'RESTful API Using Spring Boot',
      description: 'Developed a robust Spring Boot application for CRUD operations on RESTful APIs, leveraging MongoDB for user data storage. Utilized Postman for comprehensive API testing to facilitate efficient data management.',
      image: '',
      icon: 'fas fa-server',
      technologies: ['Spring Boot', 'Java', 'MongoDB', 'Postman Tool'],
      liveLink: '',
      githubLink: 'https://github.com/chakali-narendra'
   },
   {
      id: 2,
      title: 'EEG Based Human Emotion Recognition',
      description: 'Developed a deep learning model for classifying human emotions from EEG signals using Python. Conducted data preprocessing and feature extraction, employing CNN and LSTM architectures to accurately identify emotions such as happiness, anger, sadness, and neutrality.',
      image: '',
      icon: 'fas fa-brain',
      technologies: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'Machine learning algorithms'],
      liveLink: '',
      githubLink: 'https://github.com/chakali-narendra'
   }
];

// ===================================
// EXPERIENCE & EDUCATION DATA
// ===================================
const EXPERIENCE = [
   {
      id: 1,
      type: 'education',
      title: 'BE/B.Tech in Computer Science',
      organization: 'Sree Rama Engineering College, Tirupati (JNTUA)',
      date: '2021 - 2025',
      description: 'Completed Bachelor of Technology with 78% aggregate. Gained strong foundation in software development, data structures, algorithms, and full-stack development.'
   },
   {
      id: 2,
      type: 'education',
      title: 'Intermediate (PUC)',
      organization: 'Dr Jyothirmayi Memorial Junior College, Adoni',
      date: '2019 - 2021',
      description: 'Completed Intermediate education under Board of Intermediate Education, Andhra Pradesh with 76.3% marks.'
   },
   {
      id: 3,
      type: 'education',
      title: 'SSLC (10th Grade)',
      organization: 'Bhashyam EM High School, Adoni',
      date: '2019',
      description: 'Completed Secondary School Education under State Board of Secondary Education with 92.15% marks.'
   }
];

// ===================================
// CERTIFICATIONS DATA
// ===================================
const CERTIFICATIONS = [
   {
      id: 1,
      title: 'Fullstack Web Development',
      issuer: 'Tap Academy',
      year: '2024',
      icon: 'fas fa-code',
      description: 'Mastered Core Java, Advanced Java (JDBC, J2EE, Servlets), Spring, Hibernate, MySQL, and Frontend Development. Gained hands-on experience in OOP, Collections, Multithreading, Exception Handling, and Java 8 Features (Lambda Expressions, Stream API). Applied skills in multiple projects, including a Capstone Online Food Delivery Application, showcasing full-stack development from database integration to responsive UI design.'
   },
   {
      id: 2,
      title: 'AI-ML Virtual Internship',
      issuer: 'Edu Skills (AICTE & AWS Academy)',
      year: '2025',
      icon: 'fas fa-robot',
      description: 'Successfully completed a 10-week AI-ML Virtual Internship conducted from Jan to Mar 2025. The program was organized under the AICTE - Eduskills Virtual Internship Initiative, with curriculum provided by AWS Academy. The internship focused on building practical knowledge and skills in Artificial Intelligence and Machine Learning, enabling hands-on experience with industry-relevant tools, concepts, and applications.'
   },
   {
      id: 3,
      title: 'Problem Solving & Critical Thinking',
      issuer: 'EdX (FullbridgeX)',
      year: '2024',
      icon: 'fas fa-brain',
      description: 'Earned a Professional Certificate demonstrating skills in structured problem-solving and critical thinking. Successfully completed coursework designed for workplace application.'
   }
];

// ===================================
// SKILLS DATA
// ===================================
const SKILLS = [
   { name: 'Core Java', icon: 'fab fa-java' },
   { name: 'Adv Java', icon: 'fab fa-java' },
   { name: 'Spring', icon: 'fas fa-leaf' },
   { name: 'JSP', icon: 'fas fa-file-code' },
   { name: 'JDBC', icon: 'fas fa-database' },
   { name: 'MySQL', icon: 'fas fa-database' },
   { name: 'MongoDB', icon: 'fas fa-leaf' },
   { name: 'React', icon: 'fab fa-react' },
   { name: 'JavaScript', icon: 'fab fa-js' },
   { name: 'HTML5', icon: 'fab fa-html5' },
   { name: 'CSS3', icon: 'fab fa-css3-alt' },
   { name: 'DSA', icon: 'fas fa-project-diagram' },
   { name: 'SQL', icon: 'fas fa-table' },
   { name: 'DBMS', icon: 'fas fa-server' },
   { name: 'OOPs', icon: 'fas fa-cubes' }
];

// ===================================
// NAVIGATION LINKS
// ===================================
const NAV_LINKS = [
   { name: 'Home', href: '#hero' },
   { name: 'Projects', href: '#projects' },
   { name: 'Experience', href: '#experience' },
   { name: 'Skills', href: '#skills' },
   { name: 'Contact', href: '#contact' }
];

// ===================================
// ANIMATION SETTINGS
// ===================================
const ANIMATION_CONFIG = {
   typingSpeed: 100,       // milliseconds per character
   erasingSpeed: 50,       // milliseconds per character
   pauseDuration: 2000,    // pause between words
   loaderDuration: 1500    // loader display time
};
