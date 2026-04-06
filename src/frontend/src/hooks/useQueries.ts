import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Job } from "../backend";
import { useActor } from "./useActor";

export function useListJobs() {
  const { actor, isFetching } = useActor();
  return useQuery<Job[]>({
    queryKey: ["jobs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listJobs();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3000,
  });
}

export function useGetJob(id: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Job>({
    queryKey: ["job", id],
    queryFn: async () => {
      if (!actor || !id) throw new Error("No actor or id");
      return actor.getJob(id);
    },
    enabled: !!actor && !isFetching && !!id,
    refetchInterval: (query) => {
      const data = query.state.data;
      if (!data) return 2000;
      if (data.status === "pending" || data.status === "processing")
        return 2000;
      return false;
    },
  });
}

export function useCreateTranslationJob() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      sourceBlobId,
      targetLanguage,
    }: {
      sourceBlobId: string;
      targetLanguage: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.createTranslationJob(sourceBlobId, targetLanguage);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}
