import type { PortfolioDataBundle } from '../types/portfolio';

export const dataEn: PortfolioDataBundle = {
  personalInfo: {
    name: 'Ekkaluck (Nate) Doungmusik',
    title: 'Electronics and IoT Developer',
    avatar: '/assets/images/my-avatar.png',
    email: 'ctrlaltnate.dev@gmail.com',
    phone: '+66 (0) 92-538-8313',
    location: 'Lampang, Thailand 52220',
    birthday: 'June 17, 1998',
    socials: {
      facebook: 'https://www.facebook.com/ctrlaltnate.dev/',
      github: 'https://github.com/ctrlaltnate-dev',
      instagram: 'https://instagram.com/ctrlaltnate_',
      linkedin: 'https://www.linkedin.com/in/ekkaluck-d',
    },
  },
  experience: [
    {
      company: 'Generation Thailand',
      role: 'Junior Software Developer Learner (Cohort #13)',
      period: 'Oct 2026',
      logo: '/assets/images/logo-generation.svg',
      details: [
        'Finished a 12-week software bootcamp focused on practical full-stack web engineering (Cohort #13).',
        'Created web applications in small groups using React, Node.js, Express, and PostgreSQL/MongoDB.',
        'Followed standard Scrum practices, including daily check-ins, sprint tasks, and GitHub code reviews.',
      ],
    },
    {
      company: 'Fastwork',
      role: 'Electronics IoT & Software Developer (Freelancer)',
      period: '2022 — Present',
      logo: '/assets/images/logo-fastwork.png',
      details: [
        'Built web and mobile dashboards linked to Raspberry Pi and ESP32 hardware via Node.js and React.',
        'Delivered complete IoT platforms connecting physical sensors directly to web reporting tools for client project needs.',
      ],
    },
    {
      company: 'AIA Surawong HQ',
      role: 'IT Technician - One Stop Service',
      period: '2020 — 2021',
      logo: '/assets/images/logo-aia.png',
      details: [
        'Established access controls and security protocols for printed documents.',
        'Maintained printers and RFID systems, reducing downtime by 30%.',
        'Programmed chatbots as alternatives to the ticket system to improve user requests.',
      ],
    },
    {
      company: 'Kantana Organization & Event Management',
      role: 'Technical Support Staff / Event Presenter',
      period: '2019',
      logo: '/assets/images/logo-kantana.png',
      details: [
        'Responsible for technical support in the museum and external events.',
        'Maintained multimedia exhibition (light/sound) and IT systems.',
        'Served as a museum guide, leading groups and imparting environmental knowledge.',
      ],
    },
    {
      company: 'Chulalongkorn University Museum',
      role: 'Technical Support Staff / Tour Presenter',
      period: '2019',
      logo: '/assets/images/logo-chula.png',
      details: [
        'Maintained multimedia and IT systems, ensuring 98% uptime.',
        'Prepared tours and guided visitors to improve feedback scores.',
      ],
    },
    {
      company: 'EGAT Maemoh',
      role: 'Internship - Electrical Maintenance and Gas Control',
      period: 'Feb — Apr 2018',
      logo: '/assets/images/logo-egat.png',
      details: [
        'Controlled SO2 and gas sensors to reduce errors in measurements by 15%.',
        'Assisted in maintenance and repair of electrical equipment and sensors in the power plant.',
      ],
    },
    {
      company: 'EGAT Maemoh',
      role: 'Junior Tour Guide (Part-time)',
      period: '2013 — 2020',
      logo: '/assets/images/logo-egat.png',
      details: [
        'Guided visitors through the power plant for more than 5,000 hours.',
        'Explained electricity generation and environmental protection projects.',
      ],
    },
  ],
  education: [
    {
      degree: 'Diploma Vocational Certificate in Industrial Electronics — GPA 3.93/4.00',
      school: 'Lampang Technical College',
      year: '2017 — 2019',
      logo: '/assets/images/logo-lampang-tech.png',
    },
    {
      degree: 'Vocational Certificate in Electronics — GPA 3.90/4.00',
      school: 'Lampang Technical College',
      year: '2015 — 2017',
      logo: '/assets/images/logo-lampang-tech.png',
    },
  ],
  awards: [
    {
      title: '2nd Runner-Up (3rd Place) & Popular Vote — MaskedMatch, Generation Thailand Hackathon',
      year: '2026',
      image: '/assets/images/project-maskedmatch-4.jpg',
      extraImages: [
        '/assets/images/project-maskedmatch-5.jpg',
        '/assets/images/project-maskedmatch-6.jpg',
      ],
      details: [
        'Team "แหกกระท้อน" (Haek Kra-thon) — won 2nd Runner-Up (10,000 THB) & Popular Vote Award during Aug 28–30 (72-hour hackathon).',
        'Served as Lead Web Developer / Tech Lead: architected, built, and deployed the blind recruitment recruiter portal on Vercel.',
        'Supported by Generation Thailand, MHESI, JobThai, ShakeSphere, MFEC, Microsoft, and Canva.',
      ],
    },
    {
      title: '3rd Place, ThaiSFTT IoT Programming Competition, ToT Public Company Limited',
      year: '2020',
      image: '/assets/images/award-thaifstt.png',
      extraImages: [
        '/assets/images/award-thaifstt-2.png',
        '/assets/images/award-thaifstt-3.png',
      ],
      details: [
        'Programming and building a Smart NodeMCU IoT system.',
        'Recognized for innovative design and setup of the MikroTik IoT environment.',
      ],
    },
    {
      title: '2nd Place Royal Award, KidsAlarm (Gen2 with AI Integration) Junior Inventor VEC Thailand',
      year: '2018',
      image: '/assets/images/award-royal.png',
      extraImages: [
        '/assets/images/award-royal-2.png',
        '/assets/images/award-royal-3.png',
      ],
      details: [
        'Runner-up for KidsAlarm (Gen 2 with AI Integration) (Junior Inventor VEC Thailand).',
        'Award received personally by Her Royal Highness Princess Maha Chakri Sirindhorn.',
      ],
    },
    {
      title: 'Thailand-Korea Kooperations-Workshop, Lampang Technical College',
      year: '2018',
      image: '/assets/images/award-korea.png',
      details: [
        'Working with Korean researchers on joint IoT solutions.',
        'Included training in Korean language and electronics (PCB design).',
      ],
    },
    {
      title: '1st Place, KidsAlarm RRR Award National Award of Thailand, Bangkok',
      year: '2016',
      image: '/assets/images/award-rrr.png',
      extraImages: [
        '/assets/images/award-rrr-2.png',
        '/assets/images/award-rrr-3.png',
      ],
      details: [
        'Development of KidsAlarm, an AI-controlled child safety system in the vehicle.',
        'Features: Automatic ventilation control, SOS alarm and mobile push notifications.',
        'The project was presented at ITE College Central, Singapore.',
      ],
    },
    {
      title: "Thailand's top 10 student representatives, SEAMEO Exchange Program @ Wuxi, China",
      year: '2016',
      image: '/assets/images/award-seameo.png',
      extraImages: ['/assets/images/award-seameo-2.png'],
      details: [
        'Selection for the SEAMEO student exchange program in China to present the KidsAlarm innovation.',
      ],
    },
  ],
  projectsData: [
    {
      id: 'maskedmatch',
      title: 'MaskedMatch — Blind Recruitment Platform',
      category: 'Full-Stack Web Application',
      image: '/assets/images/project-maskedmatch-logo.svg',
      extraImages: [
        '/assets/images/project-maskedmatch.jpg',
        '/assets/images/project-maskedmatch-2.jpg',
        '/assets/images/project-maskedmatch-3.jpg',
        '/assets/images/project-maskedmatch-4.jpg',
        '/assets/images/project-maskedmatch-5.jpg',
        '/assets/images/project-maskedmatch-6.jpg',
        '/assets/images/project-maskedmatch-7.jpg',
        '/assets/images/project-maskedmatch-8.jpg',
        '/assets/images/project-maskedmatch-9.jpg',
      ],
      description:
        '2nd Runner-Up & Popular Vote Award — Generation Thailand Hackathon 2026 (Team "แหกกระท้อน" / Haek Kra-thon). Led web architecture as Tech Lead to ship a skill-first blind recruitment portal on Vercel in 72 hours. Live demo: https://lnkd.in/gXdisc8U',
      richContent: [
        { type: 'h3', text: 'Objective' },
        {
          type: 'p',
          text: 'Over an intense 3-day hackathon (Aug 28–30), Team "แหกกระท้อน" (Haek Kra-thon) built MaskedMatch to eliminate hiring bias and empower fresh graduates through skill-first, blind matching before revealing candidate identities. Live recruiter demo: https://lnkd.in/gXdisc8U',
        },
        { type: 'h3', text: 'Key Highlights' },
        {
          type: 'ul',
          items: [
            'Two Awards Won: Earned 2nd Runner-Up (10,000 THB) and Popular Vote Award at Generation Thailand Hackathon 2026.',
            'Lead Web Dev / Tech Lead: Architected the responsive Next.js & React app from scratch and deployed live on Vercel in 72 hours.',
            'Two-Sided Swipe & AI Assessment: Features CV-to-JD comparison, 11-question AI scenario assessments, and bias-free swipe matching.',
            'Partner Ecosystem: Presented before Generation Thailand, MHESI, JobThai, ShakeSphere, MFEC, Microsoft, and Canva.',
          ],
        },
        { type: 'h3', text: 'Workflow' },
        {
          type: 'ol',
          items: [
            'Candidate submits a skill-first profile with project evidence while identity fields stay masked.',
            'Matching engine surfaces top-fit profiles into the recruiter portal dashboard.',
            'Recruiters shortlist candidates strictly by skill metrics and role fit.',
            'Identity reveals only after mutual shortlist confirmation to advance to interview.',
          ],
        },
      ],
    },
    {
      id: 'that-tae',
      title: 'That-Tae — Full-Stack E-Commerce',
      category: 'Full-Stack Web Application',
      image: 'https://thattae.vercel.app/assets/logo_brown_choc-BxfZMUTg.png',
      extraImages: [
        '/assets/images/project-that-tae.jpg',
        '/assets/images/project-that-tae-2.jpg',
        '/assets/images/project-that-tae-3.jpg',
      ],
      description:
        'Responsive Thai elemental cooking kit e-commerce platform built with React, Node.js, Express, MongoDB, and Tailwind CSS — Generation Thailand Cohort #13 Team Project 2026. Live: https://thattae.vercel.app/',
      richContent: [
        { type: 'h3', text: 'Objective' },
        {
          type: 'p',
          text: 'Build a complete full-stack e-commerce web platform for Thai traditional element-based cooking kits featuring user authentication, elemental quiz & Identity Pass, product catalog, cart management, and checkout flows. Live demo: https://thattae.vercel.app/',
        },
        { type: 'h3', text: 'Key Highlights' },
        {
          type: 'ul',
          items: [
            'Full-Stack Architecture: Connected React + Tailwind CSS frontend with Node.js, Express, and MongoDB RESTful APIs.',
            'Auth & Security: Implemented account signup, login, and protected checkout flows.',
            'Shopping Experience: Interactive product catalog, filtering, persistent cart management, and order review.',
            'Agile Team Delivery: Built collaboratively using Scrum standups, sprint boards, and GitHub PR reviews.',
          ],
        },
        { type: 'h3', text: 'Workflow' },
        {
          type: 'ol',
          items: [
            'Users browse and filter curated cooking kit catalogs across mobile and desktop.',
            'Authenticated users add items, update quantities, and manage their cart state.',
            'RESTful APIs validate orders and persist transactions securely in MongoDB.',
            'Order summaries confirm checkout and track fulfillment status.',
          ],
        },
      ],
    },
    {
      id: 'ecg-ai',
      title: 'Myocardial Infarction AI Prediction',
      category: 'IoT & AI Embedded System',
      image: '/assets/images/project/ecg/cardia-logo.svg',
      extraImages: [
        '/assets/images/project/ecg/applogo.jpg',
        '/assets/images/project/ecg/app0.jpg',
        '/assets/images/project/ecg/app1.jpg',
        '/assets/images/project/ecg/app2.jpg',
        '/assets/images/project/ecg/circuitdraft1.jpg',
        '/assets/images/project/ecg/circuitdraft2.jpg',
        '/assets/images/project/ecg/circuitdraft3.jpg',
        '/assets/images/project/ecg/finishecg.jpg',
        '/assets/images/project/ecg/preparepcb.jpg',
        '/assets/images/project/ecg/testgraph.jpg',
        '/assets/images/project/ecg/testlog.jpg',
      ],
      description:
        'Developed an AI-based embedded system to detect Myocardial Infarction (MI) using single-lead ECG with ≥90% accuracy.',
      richContent: [
        { type: 'h3', text: 'Objective' },
        {
          type: 'p',
          text: 'Developed an AI-based embedded system to detect Myocardial Infarction (MI) using single-lead ECG with ≥90% accuracy.',
        },
        { type: 'h3', text: 'System Design' },
        {
          type: 'ul',
          items: [
            'PCB & Circuit: Custom PCB with ADS1293 ECG front-end, Arduino Pro Mini, and Bluetooth (HC-05/HC-10).',
            'Edge Device: Raspberry Pi CM5 (4GB RAM, 32GB eMMC) for offline & real-time ECG signal processing.',
            'Mobile App: iOS (Swift) app for real-time ECG visualization and MI alerts.',
          ],
        },
        { type: 'h3', text: 'AI Model Training' },
        {
          type: 'ul',
          items: [
            'Dataset: PTB Diagnostic ECG Database (549 records, 294 patients).',
            'Preprocessing: Noise removal using Fourier Decomposition Method (FDM).',
            'Feature Extraction: Entropy, Kurtosis, Energy, statistical and wavelet features.',
            'Classification: Machine Learning (kNN, SVM) → MI vs Non-MI (Healthy + Other diseases).',
            'Accuracy: Achieved ≥90% in MI detection.',
          ],
        },
        { type: 'h3', text: 'Workflow' },
        {
          type: 'ol',
          items: [
            'ECG acquisition (Lead II) → PCB (ADS1293 + Arduino).',
            'Wireless transfer to Raspberry Pi CM5.',
            'Preprocessing + Feature Extraction.',
            'AI classification (MI / Non-MI).',
            'Real-time alert & data visualization on Swift app.',
          ],
        },
        { type: 'h3', text: 'Key Results' },
        {
          type: 'ul',
          items: [
            'High-accuracy MI detection (>90%).',
            'Portable embedded hardware (PCB).',
            'Real-time ECG monitoring with iOS integration.',
          ],
        },
      ],
    },
    {
      id: 'kidsalarm',
      title: 'KidsAlarm (Child-In-Van Alarm)',
      category: 'IoT & Image Processing',
      image: '/assets/images/project-kidsalarm-logo.svg',
      extraImages: [
        '/assets/images/project-kidsalarm.jpg',
        '/assets/images/project-kidsalarm-2.jpg',
        '/assets/images/project-kidsalarm-3.jpg',
        '/assets/images/project-kidsalarm-4.jpg',
      ],
      description:
        'A system to prevent child fatalities in vehicles using Image Processing, automatic safety actions, and instant GPS notifications.',
      richContent: [
        {
          type: 'p',
          text: "The project's objective is to prevent child fatalities in vehicles caused by being trapped and running out of oxygen, a preventable accident often resulting from driver oversight or unforeseen circumstances.",
        },
        { type: 'h3', text: 'How It Works' },
        {
          type: 'ul',
          items: [
            'Activation: The system is powered up and begins surveillance immediately after the driver removes the car key and went out.',
            'Detection: It uses a camera and Image Processing techniques on a Raspberry Pi board to detect movement inside the car.',
            'Automatic Safety Action: Upon detecting a child, the device instantly activates and automatically lowers the car windows to ensure the child has an air supply and reduce the risk of suffocation.',
            'Instant Notification and GPS Alert: The system immediately sends an alert notification, including the GPS location, to a dedicated mobile application for the driver, parents, or other guardians.',
            'Logging and Confirmation: To aid in assistance, the system takes a picture (latching the shutter) to accompany the alert. It then stores a log and sends a final confirmation notification to the application once the child has been rescued.',
          ],
        },
        { type: 'h3', text: 'Key Highlights' },
        {
          type: 'ul',
          items: [
            'Automatic vehicle power-off activation',
            'Real-time motion detection and camera shutter capture',
            'Instant GPS-tagged mobile alert notifications',
            'Automated event logging and rescue confirmation',
            'Designed to prevent child-in-vehicle emergencies',
          ],
        },
        { type: 'h3', text: 'Achievements' },
        {
          type: 'ul',
          items: [
            'Winner of the National RRR AWARD Thailand 2016 in the Outstanding Innovation and Marketing Plan category.',
            '2nd Place National Level in the Junior Inventor VEC Thailand competition, where the team was honored to receive the award from H.R.H. Princess Bajrakitiyabha Narendira Debyavati.',
          ],
        },
      ],
    },
    {
      id: 'student-checker',
      title: 'Student Checker System with RFID + WebApp',
      category: 'Cloud IoT & RFID System',
      image: '/assets/images/project-studentchecker-logo.svg',
      extraImages: [
        '/assets/images/project-studentchecker.jpg',
        '/assets/images/project-studentchecker-2.jpg',
        '/assets/images/project-studentchecker-3.jpg',
      ],
      description:
        'A smart, real-time student attendance and tracking system replacing manual processes using RFID and Firebase Cloud integrations.',
      richContent: [
        {
          type: 'p',
          text: 'This project develops a smart, real-time student attendance and tracking system to replace manual paper-based processes. The system integrates RFID technology, embedded systems, and cloud-based web applications to improve accuracy, efficiency, and student safety. It enables automatic attendance recording, real-time status monitoring, and centralized data management through a scalable IoT architecture.',
        },
        {
          type: 'p',
          text: 'The system consists of two main components. The hardware unit, built using Raspberry Pi 4, RFID RC522, and an OLED display, reads student RFID cards and instantly synchronizes attendance data to the cloud via Wi-Fi. The web application, developed using Google Firebase (Realtime Database, Authentication, and Hosting), allows teachers and parents to access attendance information in real time across devices.',
        },
        { type: 'h3', text: 'How It Works' },
        {
          type: 'ol',
          items: [
            'RFID Card Scan: A student taps their RFID card on the Raspberry Pi 4 unit equipped with an RFID RC522 reader at boarding or check-in.',
            'Local Feedback: The onboard OLED display immediately confirms the scan status and student check-in/out event.',
            'Cloud Synchronization: Attendance records are transmitted instantaneously over Wi-Fi to Google Firebase Realtime Database.',
            'Real-Time Access: Teachers and parents view live attendance, transportation status, and payment records across devices via the React WebApp.',
          ],
        },
        { type: 'h3', text: 'Key Highlights' },
        {
          type: 'ul',
          items: [
            'Real-time RFID-based attendance tracking',
            'Contactless and paperless system',
            'Cloud-synchronized database (NoSQL – Firebase)',
            'Role-based access control (Admin / Parent)',
            'School transportation check-in/out monitoring based on React WebApp',
            'Financial data support for daily/monthly payment tracking',
            'Cross-platform web access (Desktop & Mobile)',
            'Embedded system programmed in Python on Raspberry Pi',
          ],
        },
        {
          type: 'p',
          text: 'The system was tested for hardware accuracy, web functionality, cross-browser compatibility, and user satisfaction. Results show improved efficiency, reduced administrative errors, enhanced safety transparency, and stronger digital infrastructure for smart-school implementation. This project demonstrates practical integration of Embedded Systems, IoT, and Cloud Computing in educational technology.',
        },
      ],
    },
    {
      id: 'smart-guide',
      title: 'Smart Guide – Hospital Navigation',
      category: 'Embedded BLE & Navigation',
      image: '/assets/images/project-smartguide-logo.svg',
      extraImages: [
        '/assets/images/project-smartguide.jpg',
        '/assets/images/project-smartguide-2.jpg',
        '/assets/images/project-smartguide-3.jpg',
      ],
      description:
        'Embedded hospital navigation system guiding patients step-by-step through treatment stations using BLE RSSI, NFC, and LVGL.',
      richContent: [
        {
          type: 'p',
          text: 'Embedded hospital navigation system designed to guide patients step-by-step through treatment stations using proximity detection, secure identification, and real-time workflow control. The system replaces complex indoor positioning with a lightweight BLE RSSI distance estimation model.',
        },
        {
          type: 'p',
          text: 'The system uses BLE RSSI-based proximity detection to estimate distance and trigger navigation when the user is within a defined threshold (~4 meters), providing a low-cost indoor positioning solution without GPS. Workflow control is managed through a finite state machine (FSM), ensuring patients follow a strict sequence (REGISTERED → FILTER → DOCTOR → PAYMENT → PHARMACY → FINISH) with real-time synchronization via HTTP.',
        },
        {
          type: 'p',
          text: 'Patient identity is secured using NFC tags, preventing incorrect step transitions and reducing manual errors. The embedded system integrates a GUI (LVGL) and digital audio feedback (I2S DAC) to provide clear visual and voice guidance. Overall communication combines BLE (proximity), HTTP (state sync), NFC (ID verification), and I2S (audio output) into a unified embedded navigation architecture.',
        },
        { type: 'h3', text: 'How It Works' },
        {
          type: 'ol',
          items: [
            'BLE Proximity Detection: Measures BLE RSSI signal strength to detect when a patient approaches within ~4 meters of a treatment station.',
            'NFC Identity Verification: Patients scan their NFC tag to verify identity securely and prevent incorrect station transitions.',
            'FSM Workflow Validation: A finite state machine enforces the strict hospital sequence (REGISTERED → FILTER → DOCTOR → PAYMENT → PHARMACY → FINISH).',
            'HTTP State Sync: Current step transitions synchronize in real time with the backend management WebApp over HTTP.',
            'LVGL & Audio Guidance: Clear visual cues on the LVGL display and spoken prompts via the I2S DAC guide the patient to the next station.',
          ],
        },
        { type: 'h3', text: 'Technical Highlights' },
        {
          type: 'ul',
          items: [
            'BLE RSSI-based distance estimation',
            'Finite State Machine workflow design',
            'Modular embedded architecture',
            'Real-time event-driven system',
            'Scalable multi-station structure',
          ],
        },
        { type: 'h3', text: 'Application Potential' },
        {
          type: 'ul',
          items: [
            'Smart hospitals',
            'Healthcare automation',
            'Indoor IoT navigation systems',
            'Embedded real-time guidance devices work with HTTP WebApp management',
          ],
        },
      ],
    },
    {
      id: 'smartcane',
      title: 'SmartCane IoT Assistive Device',
      category: 'Assistive IoT System',
      image: '/assets/images/project-smartcane-logo.svg',
      extraImages: [
        '/assets/images/project-smartcane.jpg','/assets/images/project-smartcane-2.jpg'],
      description:
        "IoT-based smart assistive system designed to monitor a user's real-time location, fall detection, and safety status via geofencing.",
      richContent: [
        {
          type: 'p',
          text: "SmartCane is an IoT-based smart assistive system designed to monitor a user's real-time location and safety status. The system integrates a smart walking cane device with a web application for live tracking, geofencing, and remote monitoring.",
        },
        {
          type: 'p',
          text: "SmartCane combines an IoT device and a web-based dashboard to track a user's live GPS location, monitor device status, and ensure safety within a predefined safe zone. The system uses Firebase for real-time data synchronization and Google Maps API for visualization, allowing caregivers to monitor users remotely and receive alerts if the user moves outside a designated area.",
        },
        { type: 'h3', text: 'How It Works' },
        {
          type: 'ul',
          items: [
            'The SmartCane device sends GPS location and status data (Motion/Fall detection data (IMU sensor)) to Firebase Realtime Database.',
            'The web application retrieves data in real time.',
            'The system calculates distance between Current location and Home (safe zone) location.',
            "If the user exits the defined radius: The system displays 'Out of area' warning.",
            'Google Maps API visualizes: Live position, Home location, and Geofence radius (safe zone circle).',
          ],
        },
        { type: 'h3', text: 'Key Features' },
        {
          type: 'ul',
          items: [
            'Real-time GPS tracking, Geofencing with customizable radius and Live device status monitoring (Online/Offline)',
            'Fall detection using motion sensor (IMU)',
            'Safe zone visualization with Google Maps',
            'Address auto-conversion from coordinates (Reverse Geocoding)',
            'Firebase-based real-time cloud synchronization',
            'Responsive web interface (Mobile & Desktop)',
            'Settings page for home location & radius configuration by REACT WebApp',
          ],
        },
      ],
    },
  ],
  services: [
    {
      title: 'IoT & Electronics',
      description: 'I develop and prototype IoT systems using Raspberry Pi, NodeMCU, and various microcontrollers.',
      icon: 'iot',
    },
    {
      title: 'Programming',
      description: 'Full-stack & embedded coding across JavaScript, TypeScript, Go, Python, C/C++, HTML/CSS, and mobile development.',
      icon: 'programming',
    },
    {
      title: 'IT Systems',
      description: 'Hands-on across hardware maintenance, CCTV installation, enterprise printer access control, and live event lighting, audio & stage AV setup.',
      icon: 'it-systems',
    },
    {
      title: 'Software Tools',
      description: 'I am skilled in using Visual Studio Code, Microsoft Office, Adobe Photoshop, and KiCad.',
      icon: 'software-tools',
    },
  ],
  skillsData: [
    {
      category: 'Programming',
      items: [
        { name: 'JavaScript', icon: '/assets/images/logo-tech-javascript.svg' },
        { name: 'TypeScript', icon: '/assets/images/logo-tech-typescript.svg' },
        { name: 'Python', icon: '/assets/images/icon-python.png' },
        { name: 'C++', icon: '/assets/images/icon-c.png' },
        { name: 'Go', icon: '/assets/images/logo-tech-go.svg' },
        { name: 'Kotlin', icon: '/assets/images/icon-kotlin.png' },
        { name: 'Swift', icon: '/assets/images/icon-swift.png' },
      ],
    },
    {
      category: 'Full-Stack Web',
      items: [
        { name: 'React', icon: '/assets/images/logo-tech-react.svg' },
        { name: 'Next.js', icon: '/assets/images/logo-tech-nextjs.svg' },
        { name: 'Node.js', icon: '/assets/images/logo-tech-nodejs.svg' },
        { name: 'Express.js', icon: '/assets/images/logo-tech-express.svg' },
        { name: 'Tailwind CSS', icon: '/assets/images/logo-tech-tailwind.svg' },
        { name: 'Redux', icon: '/assets/images/logo-tech-redux.svg' },
        { name: 'HTML5', icon: '/assets/images/icon-html.png' },
        { name: 'CSS3', icon: '/assets/images/icon-css.png' },
      ],
    },
    {
      category: 'IoT & Electronics',
      items: [
        { name: 'Raspberry Pi', icon: '/assets/images/icon-raspberry-pi.png' },
        { name: 'ESP32', icon: '/assets/images/icon-nodemcu.png' },
        { name: 'MQTT', icon: '/assets/images/logo-tech-mqtt.svg' },
        { name: 'IoT Device', icon: '/assets/images/icon-microcontroller.png' },
        { name: 'PCB Design', icon: '/assets/images/icon-pcb.png' },
      ],
    },
    {
      category: 'Database & Cloud',
      items: [
        { name: 'PostgreSQL', icon: '/assets/images/logo-tech-postgresql.svg' },
        { name: 'MongoDB', icon: '/assets/images/logo-tech-mongodb.svg' },
        { name: 'Firebase', icon: '/assets/images/logo-tech-firebase.svg' },
        { name: 'Supabase', icon: '/assets/images/logo-tech-supabase.svg' },
        { name: 'Vercel', icon: '/assets/images/logo-tech-vercel.svg' },
      ],
    },
    {
      category: 'IT Systems',
      items: [
        { name: 'RFID', icon: '/assets/images/icon-rfid.png' },
        { name: 'Access Control', icon: '/assets/images/icon-user.png' },
        { name: 'Printers', icon: '/assets/images/icon-printer.png' },
      ],
    },
    {
      category: 'DevOps & Tools',
      items: [
        { name: 'Git', icon: '/assets/images/logo-tech-git.svg' },
        { name: 'GitHub', icon: '/assets/images/logo-tech-github.svg' },
        { name: 'Docker', icon: '/assets/images/logo-tech-docker.svg' },
        { name: 'Postman', icon: '/assets/images/logo-tech-postman.svg' },
        { name: 'Figma', icon: '/assets/images/logo-tech-figma.svg' },
        { name: 'VS Code', icon: '/assets/images/icon-vscode.png' },
        { name: 'KiCad', icon: '/assets/images/icon-kicad.png' },
        { name: 'Photoshop', icon: '/assets/images/icon-photoshop.png' },
        { name: 'Lightroom', icon: '/assets/images/icon-lightroom.png' },
        { name: 'Final Cut Pro', icon: '/assets/images/icon-finalcut.png' },
        { name: 'MS Office', icon: '/assets/images/icon-office.png' },
      ],
    },
  ],
  aboutMe: {
    headlinePre: 'Highly motivated',
    headlineHighlight: 'Electronics and IoT Developer',
    headlinePost: 'with expertise in IoT prototyping, embedded systems and IT support.',
    description:
      'Proven strong problem-solving skills and success in cost-reducing and efficiency-enhancing projects. Winner of several national and international innovation awards.',
    quote:
      '"I am looking for a position to contribute my technical knowledge and my talent for solving problems."',
  },
};
