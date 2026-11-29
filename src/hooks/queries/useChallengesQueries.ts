import { useMutation, useQuery } from '@tanstack/react-query';
import { challengesService } from '@/services/api/challengesService';
import { ChallengeListParams } from '@/services/api/types';
import { queryClient } from '@/services/queryClient';

export const challengeKeys = {
  all: ['challenges'] as const,
  list: (params: ChallengeListParams) => ['challenges', 'list', params] as const,
  detail: (id: string) => ['challenges', 'detail', id] as const,
};

export function useChallengesQuery(params: ChallengeListParams) {
  return useQuery({
    queryKey: challengeKeys.list(params),
    queryFn: () => challengesService.getChallenges(params),
  });
}

export function useChallengeDetailQuery(id: string) {
  return useQuery({
    queryKey: challengeKeys.detail(id),
    queryFn: () => challengesService.getChallengeById(id),
    enabled: Boolean(id),
  });
}

export function useJoinChallengeMutation(id: string) {
  return useMutation({
    mutationFn: () => challengesService.joinChallenge(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: challengeKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: challengeKeys.all });
    },
  });
}
