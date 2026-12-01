import { apiClient } from '@/services/api/client';
import { ENDPOINTS } from '@/services/api/endpoints';
import {
  ChallengeParticipation,
  ChallengeResponse,
} from '@/services/api/swaggerTypes';
import {
  ChallengeDto,
  ChallengeListParams,
  ChallengeListResponse,
} from '@/services/api/types';

function mapChallengeResponseToDto(item: ChallengeResponse): ChallengeDto {
  return {
    id: item.id,
    category: item.category || 'General',
    status: item.status === 'CLOSED' || item.status === 'COMPLETED' ? 'Closed' : 'Published',
    title: item.title,
    providerName: item.providerType || 'Challenge Provider',
    deadline: item.endsAt?.slice(0, 10) || 'TBD',
    reward: item.prizeAmount
      ? `${item.prizeAmount.toLocaleString()} DZD`
      : item.rewardDescription || 'Certificate',
    description: item.description,
    requirements: item.evaluationCriteria
      ? [item.evaluationCriteria]
      : ['Submit reproducible repository and documentation'],
    rules: item.eligibilityCriteria,
    teamSizeLabel: item.participationMode,
  };
}

export const challengesService = {
  async getChallenges(
    params: ChallengeListParams = {}
  ): Promise<ChallengeListResponse> {
    const raw = await apiClient.get<ChallengeResponse[]>(
      ENDPOINTS.CHALLENGES.LIST,
      false
    );

    const mapped = (Array.isArray(raw) ? raw : []).map(mapChallengeResponseToDto);

    const filtered = mapped.filter((c) => {
      const catOk =
        !params.category ||
        params.category === 'All' ||
        params.category === 'All (24)' ||
        c.category.toLowerCase() === params.category.toLowerCase();
      const searchOk =
        !params.search?.trim() ||
        c.title.toLowerCase().includes(params.search.trim().toLowerCase()) ||
        c.description.toLowerCase().includes(params.search.trim().toLowerCase());
      return catOk && searchOk;
    });

    return {
      items: filtered,
      total: filtered.length,
      page: params.page ?? 1,
      totalPages: 1,
    };
  },

  async getChallengeById(id: string): Promise<ChallengeDto> {
    const raw = await apiClient.get<ChallengeResponse>(
      ENDPOINTS.CHALLENGES.DETAIL(id),
      false
    );
    return mapChallengeResponseToDto(raw);
  },

  async joinChallenge(
    id: string,
    teamId?: string
  ): Promise<{ joined: boolean }> {
    await apiClient.post<ChallengeParticipation>(
      ENDPOINTS.CHALLENGES.PARTICIPATE(id),
      teamId ? { teamId } : {}
    );
    return { joined: true };
  },
};
