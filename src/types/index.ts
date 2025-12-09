export interface User {
  id: string | number;
  email: string;
  name: string;
  role: 'ADMIN' | 'EDITOR' | 'AUTHOR';
  bio?: string;
  profileImage?: string;
  avatarUrl?: string;
  active?: boolean;
  isActive?: boolean;
  createdAt: string;
  updatedAt: string;
  _count?: {
    articles: number;
    comments: number;
  };
}

export interface Article {
  id: string | number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featuredImage?: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  publishedAt?: string;
  views?: number;
  viewCount?: number;
  createdAt: string;
  updatedAt: string;
  authorId: string | number;
  categoryId?: string | number;
  author: {
    id: string | number;
    name: string;
    email?: string;
    avatarUrl?: string;
  };
  category?: {
    id: string | number;
    name: string;
    slug: string;
  };
  tags: Array<{
    id: string | number;
    name: string;
    slug: string;
  }>;
  _count?: {
    comments: number;
  };
}

export interface Category {
  id: string | number;
  name: string;
  slug: string;
  description?: string;
  parentId?: string | number;
  createdAt: string;
  updatedAt: string;
  parent?: {
    id: string | number;
    name: string;
    slug: string;
  };
  children?: Category[];
  _count?: {
    articles: number;
  };
}

export interface Tag {
  id: string | number;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt?: string;
  _count?: {
    articles: number;
  };
}

export interface Comment {
  id: string | number;
  content: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'SPAM';
  createdAt: string;
  updatedAt: string;
  userId?: string | number;
  articleId: string | number;
  user?: {
    id: string | number;
    name: string;
    email: string;
  };
  article: {
    id: string | number;
    title: string;
    slug: string;
  };
}

export interface Media {
  id: string | number;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url?: string;
  r2Url?: string;
  uploadedById?: string | number;
  uploadedBy?: number;
  createdAt: string;
  updatedAt?: string;
  uploader?: {
    id: string | number;
    name: string;
    email: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface DashboardStats {
  users: number;
  articles: number;
  comments: number;
  media: number;
}

export interface UserStats {
  total: number;
  active: number;
  inactive: number;
  byRole: Array<{
    role: string;
    count: number;
  }>;
}

export interface ArticleStats {
  total: number;
  published: number;
  draft: number;
  archived: number;
  totalViews: number;
}

export interface CommentStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  spam: number;
}

export interface MediaStats {
  total: number;
  totalSize: number;
  byMimeType: Array<{
    mimeType: string;
    count: number;
  }>;
}
