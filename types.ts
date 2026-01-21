export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  description: string;
  details: string[];
  category: 'residential' | 'commercial' | 'hospitality' | 'agricultural';
  imageUrl: string;
}

export interface Partner {
  name: string;
}

export enum SectionId {
  HOME = 'home',
  SERVICES = 'services',
  ABOUT = 'about',
  PORTFOLIO = 'portfolio',
  CONTACT = 'contact',
}