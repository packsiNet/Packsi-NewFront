import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { postsService, type CreatePostDto } from '@/api/services/posts.service'

export const POSTS_QUERY_KEY = 'posts'

export function usePosts(page = 1, limit = 10) {
  return useQuery({
    queryKey: [POSTS_QUERY_KEY, { page, limit }],
    queryFn: () => postsService.getAll(page, limit).then((r) => r.data),
  })
}

export function usePost(id: number) {
  return useQuery({
    queryKey: [POSTS_QUERY_KEY, id],
    queryFn: () => postsService.getById(id).then((r) => r.data),
    enabled: !!id,
  })
}

export function useCreatePost() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: CreatePostDto) =>
      postsService.create(data).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [POSTS_QUERY_KEY] })
    },
  })
}

export function useDeletePost() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => postsService.delete(id).then((r) => r.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [POSTS_QUERY_KEY] })
    },
  })
}
