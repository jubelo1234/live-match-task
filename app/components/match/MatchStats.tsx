"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { matchesEndpoints } from "@/app/endpoints/matches";
import { useSocket } from "@/app/hooks/useSocket";
import { useQueryClient } from "@tanstack/react-query";
import StatComparison from "./StatComparison";

interface MatchStatsProps {
  matchId: string;
}

export function MatchStats({ matchId }: MatchStatsProps) {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["match-stats", matchId],
    queryFn: () => matchesEndpoints.getMatchStats(matchId),
    staleTime: 5 * 1000,
  });

  const { socket } = useSocket();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!socket) return;

    const handleStatsUpdate = () => {
      queryClient.invalidateQueries({
        queryKey: ["match-stats", matchId],
      });
    };

    socket.on("stats_update", handleStatsUpdate);

    return () => {
      socket.off("stats_update", handleStatsUpdate);
    };
  }, [socket, matchId, queryClient]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-16 animate-pulse rounded-xl bg-gray-100" />
        ))}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl bg-gray-50">
        <p className="text-gray-500">Stats not available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <StatComparison
        label="Possession"
        homeValue={stats.possession.home}
        awayValue={stats.possession.away}
        unit="%"
      />
      <StatComparison
        label="Shots"
        homeValue={stats.shots.home}
        awayValue={stats.shots.away}
      />
      <StatComparison
        label="Shots on Target"
        homeValue={stats.shotsOnTarget.home}
        awayValue={stats.shotsOnTarget.away}
      />
      <StatComparison
        label="Corners"
        homeValue={stats.corners.home}
        awayValue={stats.corners.away}
      />
      <StatComparison
        label="Fouls"
        homeValue={stats.fouls.home}
        awayValue={stats.fouls.away}
      />
    </div>
  );
}
