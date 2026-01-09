
import React from 'react';

export const NAV_LINKS = [
  { label: 'Home', href: '#/' },
  { label: 'About', href: '#/about' },
  { label: 'Practice', href: '#/practice' },
  { label: 'Blog', href: '#/blog' },
  { label: 'Contact', href: '#/contact' },
];

export const MOCK_BLOGS = [
  {
    id: '1',
    title: 'The Evolution of Procedural Law in Indian Trial Courts',
    excerpt: 'An analysis of how domestic judicial systems are adapting to modern technological challenges.',
    date: 'Oct 12, 2023',
    category: 'Procedural Law',
    content: 'Long form content about procedural law...'
  },
  {
    id: '2',
    title: 'Transitioning from Trial Practice to International Law',
    excerpt: 'Reflections on how a year in criminal and civil courts provides a foundation for LLM studies.',
    date: 'Dec 05, 2023',
    category: 'Career',
    content: 'Reflections content...'
  },
  {
    id: '3',
    title: 'The Future of Private International Law in a Digital Age',
    excerpt: 'Exploring the complexities of jurisdiction and enforcement in cross-border digital disputes.',
    date: 'Jan 20, 2024',
    category: 'International Law',
    content: 'International law content...'
  },
  {
    id: '4',
    title: 'Public International Law vs. National Sovereignty',
    excerpt: 'A deep dive into the delicate balance between international obligations and local statutes.',
    date: 'Feb 15, 2024',
    category: 'Public Law',
    content: 'Content about sovereignty...'
  },
  {
    id: '5',
    title: 'Understanding Civil Procedure: A Practical Guide',
    excerpt: 'Key takeaways from 12 months in the trial courts managing complex civil litigation.',
    date: 'Mar 02, 2024',
    category: 'Civil Law',
    content: 'Civil procedure content...'
  },
  {
    id: '6',
    title: 'Criminal Justice Reforms: A Global Perspective',
    excerpt: 'Comparing domestic criminal trial procedures with international human rights standards.',
    date: 'Apr 10, 2024',
    category: 'Criminal Law',
    content: 'Criminal reform content...'
  },
  {
    id: '7',
    title: 'The Role of Treaties in Domestic Courts',
    excerpt: 'How international treaties are interpreted and applied within the domestic judicial framework.',
    date: 'May 18, 2024',
    category: 'International Law',
    content: 'Treaty interpretation content...'
  },
  {
    id: '8',
    title: 'Mediation and Arbitration in Cross-Border Disputes',
    excerpt: 'Analyzing the rise of ADR in private international law scenarios.',
    date: 'Jun 22, 2024',
    category: 'International Law',
    content: 'ADR content...'
  },
  {
    id: '9',
    title: 'Navigating Jurisdiction in Cyberspace',
    excerpt: 'Legal challenges in determining forum for internet-based criminal activities.',
    date: 'Jul 05, 2024',
    category: 'Procedural Law',
    content: 'Cyber jurisdiction content...'
  },
  {
    id: '10',
    title: 'Ethics in the Trial Court: A Young Advocate\'s View',
    excerpt: 'Maintaining professional integrity in the high-pressure environment of trial practice.',
    date: 'Aug 14, 2024',
    category: 'Ethics',
    content: 'Legal ethics content...'
  },
  {
    id: '11',
    title: 'Advanced LLM Research: Methodology and Impact',
    excerpt: 'Insights into the academic rigor of International Law studies and its practical applications.',
    date: 'Sep 30, 2024',
    category: 'Career',
    content: 'Research methodology content...'
  }
];

export const ICONS = {
  Gavel: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m14 13-5 5"/><path d="m3 21 3-3"/><path d="m9 15 10-10a2 2 0 1 1 3 3L12 18l-3-3Z"/><path d="m15 4 5 5"/></svg>
  ),
  Globe: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
  ),
  Scale: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h18"/></svg>
  ),
  Book: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
  ),
  Message: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  )
};
