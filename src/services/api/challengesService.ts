import { apiClient } from '@/services/api/client';
import { ENDPOINTS } from '@/services/api/endpoints';
import {
  ChallengeDto,
  ChallengeListParams,
  ChallengeListResponse,
} from '@/services/api/types';

export const challengesService = {
  async getChallenges(
    params: ChallengeListParams = {}
  ): Promise<ChallengeListResponse> {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'All' && params.category !== 'All (24)') {
      query.append('category', params.category);
    }
    if (params.search?.trim()) {
      query.append('search', params.search.trim());
    }
    if (params.page) {
      query.append('page', String(params.page));
    }
    if (params.limit) {
      query.append('limit', String(params.limit));
    }

    const qs = query.toString();
    const url = qs ? `${ENDPOINTS.CHALLENGES.LIST}?${qs}` : ENDPOINTS.CHALLENGES.LIST;
    return apiClient.get<ChallengeListResponse>(url, false);
  },

  async getChallengeById(id: string): Promise<ChallengeDto> {
    return apiClient.get<ChallengeDto>(ENDPOINTS.CHALLENGES.DETAIL(id), false);
  },

  async joinChallenge(id: string): Promise<{ joined: boolean }> {
    return apiClient.post<{ joined: boolean }>(ENDPOINTS.CHALLENGES.JOIN(id));
  },
};
