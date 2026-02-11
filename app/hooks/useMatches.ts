"use client";

import { useQuery } from "@tanstack/react-query";
import { matchesEndpoints } from "@/app/endpoints/matches";

export function useMatches() {
  const {
    data = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["matches"],
    queryFn: matchesEndpoints.getMatches,
    staleTime: 30 * 1000, // 30 seconds
    refetchOnWindowFocus: true,
  });

  return {
    data,
    isLoading,
    error: error as Error | null,
    refetch,
  };
}
