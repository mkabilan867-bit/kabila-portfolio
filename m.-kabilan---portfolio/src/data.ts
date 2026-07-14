import { Skill, Project, TimelineNode, Achievement } from './types';

export const SKILLS_DATA: Skill[] = [
  // Programming
  { name: 'Java', category: 'Programming' },
  { name: 'HTML/CSS', category: 'Programming' },
  { name: 'JavaScript', category: 'Programming' },
  
  // Frontend
  { name: 'React.js', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  
  // Backend
  { name: 'Java', category: 'Backend' },
  { name: 'Spring Boot', category: 'Backend' },
  
  // Database
  { name: 'MySQL', category: 'Database' },
  
  // AI
  { name: 'Prompt Engineering', category: 'AI' },
  
  // Tools
  { name: 'Git', category: 'Tools' },
  { name: 'Figma', category: 'Tools' },
  { name: 'IntelliJ', category: 'Tools' }
];

export const TIMELINE_DATA: TimelineNode[] = [
  {
    title: 'Spring Boot',
    subtitle: 'Backend Framework',
    description: 'Deep diving into building production-ready, standalone Spring applications. Focusing on REST APIs, security, and microservices architecture.'
  },
  {
    title: 'AI Tools',
    subtitle: 'Advanced Integration',
    description: 'Exploring advanced prompting techniques, LLM integrations, and leveraging AI assistants to optimize software development workflows.'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    title: 'Tourism Web App',
    description: 'A comprehensive web platform for exploring destinations, booking tours, and managing itineraries with a seamless user experience.',
    tags: ['Java', 'MySQL'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuV1KDYhWiEPDCHP-9_jFENx7X3Z2r8y_5y2YUF7PIZFQtqXztcuQkZw-igtc7StnlrN94P3rGaLet4367BtEKocXZTGAKHFoV6SkjZsfNQ59rQ5WGteOE9a8xHxZZRVsqQrCVHEf84TvTv-AcDIZmVEBFriSwBxEMhp5onCIwkAG90cZ6JxrlGw-5TWJzuWoQSNY1RZoLE3rtMfT4a7Bso4ORaKQGhp7HpPexEPzTkLqfqWDINtSOga'
  },
  {
    title: 'Personal Portfolio',
    description: 'A premium, glassmorphism-inspired portfolio showcasing projects, skills, and experience with fluid animations and modern design principles.',
    tags: ['React', 'Tailwind'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAR_a6_Vvk4SE5T9Kn4_hpP_fhbeFlY3NV9OeDUumYW6OLT-f-eSxwsmFjzkXMfgw2j_8Kbp-WqdUly0VIsLVnOavXUcv8ySoUAncN6V48nkhcO8d43GjpGkia2FLQQ5aGJxeI9NWiB4LGyi25zh-2IHyv0_cdBeulk3tbmOjp0H_MH-SsBfN6EX9T0TAcSihZi_XpjTabod4v8lwu7WI1dPvYgAPoQCterfy1HJi0dedVw0oTWKwuA'
  },
  {
    title: 'Robotic Arm',
    description: 'A programmable 3D-printed robotic arm controlled via Arduino, demonstrating principles of embedded systems and inverse kinematics.',
    tags: ['Arduino', 'C++'],
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEetNW-3GX644CbvlWhOpPGS1XQlbTpbH4rdR2VcrnMOVKlQOgnlLRQuoSS3XZasb5wqEI9JOeReLHHjjeXEY_mDwBwBahYtYIakic_cUejR21eg1AbwsisNvUcmrid5zUjSKBuylbpfWZXcg2y2L9HqOcbl1PCXifykUxR0N88Qpqwag7muBEf61P9wHim3-6gZnymvwoIpCgFwVQpvjo0RtaNABm-BYQBSkD7v5I_Xd9SiT16WHH'
  }
];

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    title: 'Athlete Honors',
    description: 'Recognized for outstanding athletic performance and team leadership in state-level competitions.',
    iconName: 'trophy'
  },
  {
    title: 'Hackathon Winner',
    description: 'First place in the annual innovation hackathon, building a functional prototype in 48 hours.',
    iconName: 'medal'
  },
  {
    title: 'NIT Programs',
    description: 'Completed specialized advanced computing workshops and certifications from NIT.',
    iconName: 'verified'
  }
];
