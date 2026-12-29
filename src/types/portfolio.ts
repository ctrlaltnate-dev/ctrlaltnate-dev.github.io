export type Language = 'en' | 'de';
export type ThemeMode = 'dark' | 'light';
export type ActiveTab = 'About' | 'Resume' | 'Portfolio';
export type PortfolioCategory = 'ALL' | 'IOT' | 'AI' | 'RFID' | 'BLE';
export type ServiceFilter = 'ALL' | 'iot' | 'programming' | 'it-systems' | 'software-tools';
export type SkillFilter = 'ALL' | 'PROGRAMMING' | 'IOT' | 'SYSTEMS' | 'TOOLS';
export type SimulatorTab = 'ecg' | 'ble' | 'smartcane';

export interface PersonalInfo {
  name: string;
  title: string;
  avatar: string;
  email: string;
  phone: string;
  location: string;
  birthday: string;
  socials: {
    facebook: string;
    github: string;
    instagram: string;
    linkedin: string;
  };
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  logo: string;
  details: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  year: string;
  logo: string;
}

export interface AwardItem {
  title: string;
  year: string;
  image: string;
  extraImages?: string[];
  details: string[];
  by?: string;
  desc?: string;
}

export type RichContentBlock =
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] };

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  image: string;
  extraImages?: string[];
  liveUrl?: string;
  description: string;
  richContent: RichContentBlock[];
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: 'iot' | 'programming' | 'it-systems' | 'software-tools';
}

export interface SkillGroup {
  category: string;
  items: { name: string; icon: string }[];
}

export interface AboutMeCopy {
  headlinePre: string;
  headlineHighlight: string;
  headlinePost: string;
  description: string;
  quote: string;
}

export interface PortfolioDataBundle {
  personalInfo: PersonalInfo;
  experience: ExperienceItem[];
  education: EducationItem[];
  awards: AwardItem[];
  projectsData: ProjectItem[];
  services: ServiceItem[];
  skillsData: SkillGroup[];
  aboutMe: AboutMeCopy;
}
