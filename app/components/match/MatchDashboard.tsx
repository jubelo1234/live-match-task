"use client";

import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useMatches } from "@/app/hooks/useMatches";
import { useSocket } from "@/app/hooks/useSocket";
import { SkeletonMatchCard } from "@/app/components/shared/SkeletonLoader";
import { MatchCard } from "./MatchCard";
import { useRouter } from "next/navigation";
import { Match } from "@/app/types";

type FilterStatus = "all" | "live" | "upcoming" | "finished";

// Helper function to map API status to filter status
const getFilterStatus = (status: Match["status"]): FilterStatus => {
  if (status === "FIRST_HALF" || status === "SECOND_HALF") return "live";
  if (status === "NOT_STARTED") return "upcoming";
  if (status === "FULL_TIME") return "finished";
  return "all";
};

export function MatchDashboard() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: matches, isLoading } = useMatches();
  const { socket, isConnected } = useSocket();
  const [filter, setFilter] = useState<FilterStatus>("all");

  // Listen for real-time match updates
  useEffect(() => {
    if (!socket || !isConnected) return;

    const handleScoreUpdate = () => {
      queryClient.invalidateQueries({ queryKey: ["matches"] });
    };

    const handleStatusChange = () => {
      queryClient.invalidateQueries({ queryKey: ["matches"] });
    };

    socket.on("score_update", handleScoreUpdate);
    socket.on("status_change", handleStatusChange);

    return () => {
      socket.off("score_update", handleScoreUpdate);
      socket.off("status_change", handleStatusChange);
    };
  }, [socket, isConnected, queryClient]);

  const filteredMatches =
    filter === "all"
      ? matches
      : matches.filter((m) => getFilterStatus(m.status) === filter);

  const handleMatchClick = (id: string) => {
    router.push(`/matches/${id}`);
  };

  return (
    <div className="space-y-6">
      {/* Filter Buttons */}
      <div className="flex gap-2 flex-wrap">
        {(["all", "live", "upcoming", "finished"] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
              filter === status
                ? "bg-green-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Matches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <SkeletonMatchCard key={i} />
            ))
          : filteredMatches.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                onClick={handleMatchClick}
              />
            ))}
      </div>

      {!isLoading && filteredMatches.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No matches found</p>
        </div>
      )}
    </div>
  );
}
