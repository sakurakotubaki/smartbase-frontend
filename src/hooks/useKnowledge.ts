'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import type {
  Knowledge,
  PaginatedResponse,
  CreateKnowledgeRequest,
  Tag,
} from '@/types/api';
import { api } from '@/lib/api';

export function useKnowledgeList(page = 1) {
  return useQuery({
    queryKey: ['knowledge', 'list', page],
    queryFn: () =>
      api.get<PaginatedResponse<Knowledge>>(`/api/knowledge/?page=${page}`),
  });
}

export function useKnowledgeDetail(id: string | number) {
  return useQuery({
    queryKey: ['knowledge', 'detail', id],
    queryFn: () => api.get<Knowledge>(`/api/knowledge/${id}/`),
    enabled: !!id,
  });
}

export function useCreateKnowledge() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: CreateKnowledgeRequest) =>
      api.post<Knowledge>('/api/knowledge/', data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['knowledge', 'list'] });
      setTimeout(() => {
        router.push(`/knowledge/${data.id}`);
      }, 1500);
    },
  });
}

export function useTags() {
  return useQuery({
    queryKey: ['tags'],
    queryFn: () => api.get<Tag[]>('/api/tags/'),
  });
}
