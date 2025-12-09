import { useQuery } from '@tanstack/react-query';
import apiClient from './client';
import { ApiResponse, Article, ArticleStats, DashboardStats, UserStats } from '../types';
import { QUERY_KEYS } from '../utils/constants';

interface CommentStatsResponse {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  spam: number;
}

interface MediaStatsResponse {
  total: number;
  totalSize: number;
  byMimeType: Array<{ mimeType: string; count: number }>;
}

export const useDashboardStats = () => {
  return useQuery({
    queryKey: QUERY_KEYS.DASHBOARD_STATS,
    queryFn: async () => {
      const [usersRes, articlesRes, commentsRes, mediaRes] = await Promise.all([
        apiClient.get<ApiResponse<UserStats>>('/users/stats'),
        apiClient.get<ApiResponse<ArticleStats>>('/articles/stats'),
        apiClient.get<ApiResponse<CommentStatsResponse>>('/comments/stats'),
        apiClient.get<ApiResponse<MediaStatsResponse>>('/media/stats'),
      ]);

      const stats: DashboardStats = {
        users: usersRes.data.data.total || 0,
        articles: articlesRes.data.data.total || 0,
        comments: commentsRes.data.data.total || 0,
        media: mediaRes.data.data.total || 0,
      };

      return stats;
    },
    retry: false,
  });
};

export const useUserStats = () => {
  return useQuery({
    queryKey: [...QUERY_KEYS.USERS, 'stats'],
    queryFn: async () => {
      const response = await apiClient.get<ApiResponse<UserStats>>('/users/stats');
      return response.data.data;
    },
  });
};

export const useArticleStats = () => {
  return useQuery({
    queryKey: [...QUERY_KEYS.ARTICLES, 'stats'],
    queryFn: async () => {
      const response = await apiClient.get<ApiResponse<ArticleStats>>('/articles/stats');
      return response.data.data;
    },
  });
};

export const useLatestArticles = () => {
  return useQuery({
    queryKey: [...QUERY_KEYS.ARTICLES, 'latest'],
    queryFn: async () => {
      const response = await apiClient.get<ApiResponse<Article[]>>('/articles', {
        params: { limit: 5, sort: 'createdAt', order: 'desc' },
      });
      return response.data.data;
    },
  });
};
