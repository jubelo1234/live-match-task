import { apiClient } from "@/app/lib/apiClient";
import { Match, ChatMessage } from "@/app/types";

export const matchesEndpoints = {
  getMatches: async () => {
    const response = await apiClient.get<{
      success: boolean;
      data: { matches: Match[]; total: number };
    }>("/api/matches");
    return response.data.matches;
  },

  getLiveMatches: async () => {
    const response = await apiClient.get<{
      success: boolean;
      data: { matches: Match[]; total: number };
    }>("/api/matches/live");
    return response.data.matches;
  },

  getMatch: async (id: string) => {
    const response = await apiClient.get<{ success: boolean; data: Match }>(
      `/api/matches/${id}`,
    );
    return response.data;
  },

  getMatchStats: async (id: string) => {
    const match = await matchesEndpoints.getMatch(id);
    if (!match.statistics) {
      throw new Error("Match statistics not available");
    }
    return match.statistics;
  },

  getMatchTimeline: async (id: string) => {
    const match = await matchesEndpoints.getMatch(id);
    return match.events || [];
  },

  getChatMessages: async () => {
    // Chat messages are handled via Socket.IO only
    return [] as ChatMessage[];
  },

  sendChatMessage: async () => {
    // Chat messages are sent via Socket.IO only
    throw new Error("Use Socket.IO to send chat messages");
  },
};
