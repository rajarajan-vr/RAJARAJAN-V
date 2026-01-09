
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  content: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
}

export enum LegalArea {
  CIVIL = 'Civil Law',
  CRIMINAL = 'Criminal Law',
  INTERNATIONAL = 'International Law',
  PROCEDURAL = 'Procedural Systems'
}
