export interface TechEntry {
  name: string;
  icon?: string;
}

export interface ProjectTechGroup {
  labelEn: string;
  labelDe: string;
  items: TechEntry[];
}

export interface ProjectStackSpec {
  shortTags: string[];
  groups: ProjectTechGroup[];
}

/**
 * Verified tech stack per project strictly grounded in /ref/data/data_en.js.
 */
export const PROJECT_TECH_STACK: Record<string, ProjectStackSpec> = {
  maskedmatch: {
    shortTags: ['Scrum Agile', 'Team', 'Next.js', 'Hackathon'],
    groups: [
      {
        labelEn: 'Frontend & UI',
        labelDe: 'Frontend & UI',
        items: [
          { name: 'Next.js', icon: '/assets/images/logo-tech-nextjs.svg' },
          { name: 'React', icon: '/assets/images/logo-tech-react.svg' },
          { name: 'Tailwind CSS', icon: '/assets/images/logo-tech-tailwind.svg' },
          { name: 'TypeScript', icon: '/assets/images/logo-tech-typescript.svg' },
        ],
      },
      {
        labelEn: 'Deploy & Workflow',
        labelDe: 'Deploy & Workflow',
        items: [
          { name: 'Vercel', icon: '/assets/images/logo-tech-vercel.svg' },
          { name: 'GitHub', icon: '/assets/images/logo-tech-github.svg' },
          { name: 'Figma', icon: '/assets/images/logo-tech-figma.svg' },
        ],
      },
    ],
  },
  'that-tae': {
    shortTags: ['Scrum Agile', 'Team', 'Full-Stack', 'MERN'],
    groups: [
      {
        labelEn: 'Frontend',
        labelDe: 'Frontend',
        items: [
          { name: 'React', icon: '/assets/images/logo-tech-react.svg' },
          { name: 'Tailwind CSS', icon: '/assets/images/logo-tech-tailwind.svg' },
          { name: 'JavaScript', icon: '/assets/images/logo-tech-javascript.svg' },
        ],
      },
      {
        labelEn: 'Backend & DB',
        labelDe: 'Backend & DB',
        items: [
          { name: 'Node.js', icon: '/assets/images/logo-tech-nodejs.svg' },
          { name: 'Express.js', icon: '/assets/images/logo-tech-express.svg' },
          { name: 'MongoDB', icon: '/assets/images/logo-tech-mongodb.svg' },
        ],
      },
      {
        labelEn: 'Tools',
        labelDe: 'Werkzeuge',
        items: [
          { name: 'GitHub', icon: '/assets/images/logo-tech-github.svg' },
          { name: 'Postman', icon: '/assets/images/logo-tech-postman.svg' },
          { name: 'REST APIs' },
        ],
      },
    ],
  },
  'ecg-ai': {
    shortTags: ['IoT', 'Edge AI', 'PCB', 'Swift'],
    groups: [
      {
        labelEn: 'Hardware & PCB',
        labelDe: 'Hardware & Platine',
        items: [
          { name: 'Raspberry Pi CM5', icon: '/assets/images/icon-raspberry-pi.png' },
          { name: 'Custom PCB', icon: '/assets/images/icon-pcb.png' },
          { name: 'KiCad', icon: '/assets/images/icon-kicad.png' },
          { name: 'ADS1293' },
          { name: 'Arduino Pro Mini', icon: '/assets/images/icon-microcontroller.png' },
        ],
      },
      {
        labelEn: 'Software & AI',
        labelDe: 'Software & KI',
        items: [
          { name: 'Python', icon: '/assets/images/icon-python.png' },
          { name: 'Swift (iOS)', icon: '/assets/images/icon-swift.png' },
          { name: 'C++', icon: '/assets/images/icon-c.png' },
          { name: 'FDM DSP' },
          { name: 'kNN / SVM' },
        ],
      },
      {
        labelEn: 'Connectivity & Data',
        labelDe: 'Verbindung & Daten',
        items: [
          { name: 'Bluetooth HC-05/10' },
          { name: 'PTB ECG Dataset' },
        ],
      },
    ],
  },
  kidsalarm: {
    shortTags: ['IoT', 'Vision AI', 'Safety'],
    groups: [
      {
        labelEn: 'Hardware & Embedded',
        labelDe: 'Hardware & Embedded',
        items: [
          { name: 'Raspberry Pi', icon: '/assets/images/icon-raspberry-pi.png' },
          { name: 'IoT Controller', icon: '/assets/images/icon-microcontroller.png' },
          { name: 'Custom PCB', icon: '/assets/images/icon-pcb.png' },
          { name: 'Camera Module' },
        ],
      },
      {
        labelEn: 'Software & Processing',
        labelDe: 'Software & Verarbeitung',
        items: [
          { name: 'Python', icon: '/assets/images/icon-python.png' },
          { name: 'Image Processing' },
        ],
      },
      {
        labelEn: 'Alerts & Safety',
        labelDe: 'Warnung & Sicherheit',
        items: [
          { name: 'GPS Alert' },
          { name: 'Mobile App Notify' },
          { name: 'Auto Window Vent' },
        ],
      },
    ],
  },
  'student-checker': {
    shortTags: ['Cloud IoT', 'RFID', 'React'],
    groups: [
      {
        labelEn: 'Hardware & Embedded',
        labelDe: 'Hardware & Embedded',
        items: [
          { name: 'Raspberry Pi 4', icon: '/assets/images/icon-raspberry-pi.png' },
          { name: 'RFID RC522', icon: '/assets/images/icon-rfid.png' },
          { name: 'OLED Display' },
        ],
      },
      {
        labelEn: 'Software & Web',
        labelDe: 'Software & Web',
        items: [
          { name: 'Python', icon: '/assets/images/icon-python.png' },
          { name: 'React', icon: '/assets/images/logo-tech-react.svg' },
          { name: 'HTML', icon: '/assets/images/icon-html.png' },
          { name: 'CSS', icon: '/assets/images/icon-css.png' },
        ],
      },
      {
        labelEn: 'Cloud & Auth',
        labelDe: 'Cloud & Auth',
        items: [
          { name: 'Firebase RTDB' },
          { name: 'Firebase Auth' },
          { name: 'Wi-Fi Sync' },
        ],
      },
    ],
  },
  'smart-guide': {
    shortTags: ['BLE', 'NFC', 'FSM', 'LVGL'],
    groups: [
      {
        labelEn: 'Hardware & Embedded',
        labelDe: 'Hardware & Embedded',
        items: [
          { name: 'ESP32 / MCU', icon: '/assets/images/icon-nodemcu.png' },
          { name: 'NFC Reader', icon: '/assets/images/icon-rfid.png' },
          { name: 'I2S Audio DAC' },
        ],
      },
      {
        labelEn: 'Firmware & UI',
        labelDe: 'Firmware & UI',
        items: [
          { name: 'C / C++', icon: '/assets/images/icon-c.png' },
          { name: 'LVGL GUI' },
          { name: 'Finite State Machine' },
        ],
      },
      {
        labelEn: 'Protocols',
        labelDe: 'Protokolle',
        items: [
          { name: 'BLE RSSI (~4m)' },
          { name: 'HTTP State Sync' },
        ],
      },
    ],
  },
  smartcane: {
    shortTags: ['Assistive IoT', 'GPS', 'React'],
    groups: [
      {
        labelEn: 'Hardware & Sensors',
        labelDe: 'Hardware & Sensoren',
        items: [
          { name: 'ESP32 / MCU', icon: '/assets/images/icon-nodemcu.png' },
          { name: 'IoT Device', icon: '/assets/images/icon-microcontroller.png' },
          { name: 'GPS Module' },
          { name: 'IMU Fall Sensor' },
        ],
      },
      {
        labelEn: 'Web Application',
        labelDe: 'Webanwendung',
        items: [
          { name: 'React', icon: '/assets/images/logo-tech-react.svg' },
          { name: 'Google Maps API' },
          { name: 'Reverse Geocoding' },
        ],
      },
      {
        labelEn: 'Cloud Sync',
        labelDe: 'Cloud-Sync',
        items: [
          { name: 'Firebase RTDB' },
          { name: 'Geofencing' },
        ],
      },
    ],
  },
};
