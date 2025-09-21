export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'farmer' | 'expert' | 'public';
  avatar?: string;
  location?: string;
  expertise?: string[];
  crops?: string[];
  joinedDate: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  author: string;
  category: string;
  image: string;
  publishedAt: string;
  likes: number;
  views: number;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  author: User;
  category: string;
  replies: Reply[];
  votes: number;
  createdAt: string;
}

export interface Reply {
  id: string;
  content: string;
  author: User;
  createdAt: string;
  votes: number;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'guide' | 'policy' | 'technique' | 'scheme';
  category: string;
  url: string;
  downloadUrl?: string;
  createdAt: string;
}
