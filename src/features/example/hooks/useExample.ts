import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { getExampleById, getExampleList } from '../services/example.service';

export function useExampleList() {
  return useQuery({
    queryKey: ['example', 'list'],
    queryFn: async () => {
      try {
        return await getExampleList();
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to load examples';
        toast.error(message);
        throw error;
      }
    },
  });
}

export function useExample(id: string | null) {
  return useQuery({
    queryKey: ['example', 'detail', id],
    enabled: Boolean(id),
    queryFn: async () => {
      try {
        return await getExampleById(id as string);
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to load example';
        toast.error(message);
        throw error;
      }
    },
  });
}
