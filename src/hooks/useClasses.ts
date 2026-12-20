import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { classesApi, type ClassSettings } from '../api/classes';
import { useAuthStore } from '../store/useAuthStore';
import { useId } from 'react';

export const useCreateClass = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: classesApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['classes'] }),
  });
};

export const useJoinClass = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: classesApi.join,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['classes'] }),
  });
};

export const useMyClasses = () => {
  const userId = useAuthStore((s) => s.user?.id);
  return useQuery({
    queryKey: ['classes', 'mine', useId],
    queryFn: classesApi.mine,
    enabled: !!userId,
  });
};

export const useClass = (id: string) => {
  const userId = useAuthStore((s) => s.user?.id);
  return useQuery({
    queryKey: ['classes', 'detail', id, userId],
    queryFn: () => classesApi.get(id),
    enabled: !!id && !!userId,
    retry: false,
  });
};

const useInvalidating = <V>(mutationFn: (v: V) => Promise<unknown>) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ['classes'] });
    },
  });
};

export const useUpdateClass = (id: string) =>
  useInvalidating((p: Partial<ClassSettings>) => classesApi.update(id, p));
export const useDeleteClass = (id: string) => useInvalidating<void>(() => classesApi.remove(id));
export const useLeaveClass = (id: string) => useInvalidating<void>(() => classesApi.leave(id));
export const useKickStudent = (id: string) =>
  useInvalidating((userId: string) => classesApi.kick(id, userId));
