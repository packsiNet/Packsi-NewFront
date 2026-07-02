import apiClient from '@/api/client'
import { API_ENDPOINTS } from '@/api/endpoints'
import type { ApiResponse, PaginatedResponse } from '@/types'

export interface Post {
  id: number
  title: string
  body: string
  userId: number
}

export interface CreatePostDto {
  title: string
  body: string
  userId: number
}

export const postsService = {
  getAll: (page = 1, limit = 10) =>
    apiClient.get<PaginatedResponse<Post>>(API_ENDPOINTS.POSTS.BASE, {
      params: { page, limit },
    }),

  getById: (id: number) =>
    apiClient.get<ApiResponse<Post>>(API_ENDPOINTS.POSTS.BY_ID(id)),

  create: (data: CreatePostDto) =>
    apiClient.post<ApiResponse<Post>>(API_ENDPOINTS.POSTS.BASE, data),

  update: (id: number, data: Partial<CreatePostDto>) =>
    apiClient.put<ApiResponse<Post>>(API_ENDPOINTS.POSTS.BY_ID(id), data),

  delete: (id: number) =>
    apiClient.delete<ApiResponse<null>>(API_ENDPOINTS.POSTS.BY_ID(id)),
}
