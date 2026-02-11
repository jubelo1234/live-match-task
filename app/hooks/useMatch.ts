"use client";

import { useQuery } from "@tanstack/react-query";
import { matchesEndpoints } from "@/app/endpoints/matches";
import { Match } from "@/app/types";

export function useMatch(id: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["match", id],
    queryFn: () => matchesEndpoints.getMatch(id),
    enabled: !!id,
    staleTime: 10 * 1000, // 10 seconds
  });

  return {
    data: data as Match | undefined,
    isLoading,
    error: error as Error | null,
  };
}
