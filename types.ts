// Fix: Add import for React to resolve 'Cannot find namespace React' error.
import React from 'react';

export interface Program {
  title: string;
  description: string;
  imageUrl: string;
  duration: string;
}

export interface Teacher {
  name: string;
  title: string;
  bio: string;
  imageUrl: string;
}

export interface NewsArticle {
  title: string;
  date: string;
  excerpt: string;
  imageUrl: string;
}

export interface LegalSection {
  id: string;
  title: string;
  content: React.ReactNode;
}
