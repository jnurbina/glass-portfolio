import { FaGithub, FaLinkedin, FaEnvelope, FaFilePdf } from 'react-icons/fa';
import { contact } from '@/content/site';

export interface Link {
  title: string;
  url: string;
  icon: React.ComponentType | string;
}

export interface Category {
  title: string;
  links: Link[];
}

export const categories: Category[] = [
  {
    title: '[ Code Socials ]',
    links: [
      { title: 'GitHub', url: contact.github, icon: FaGithub },
      { title: 'LinkedIn', url: contact.linkedin, icon: FaLinkedin },
    ],
  },
  {
    title: '[ Comms ]',
    links: [{ title: 'Email', url: contact.email, icon: FaEnvelope }],
  },
  {
    title: '[ For You ]',
    links: [{ title: 'Resume (PDF)', url: contact.resume, icon: FaFilePdf }],
  },
];
