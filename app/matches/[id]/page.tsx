"use client";

import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useSocket } from "@/app/hooks/useSocket";
import { MatchDetail } from "@/app/components/match/MatchDetail";
import { SkeletonLoader } from "@/app/components/shared/SkeletonLoader";
import { useMatch } from "@/app/hooks/useMatch";
import { ErrorBoundary } from "@/app/components/shared/ErrorBoundary";

export default function MatchDetailPage() {
  const params = useParams();
  const matchId = params.id as string;
  const { data: match, isLoading, error } = useMatch(matchId);
  const { socket } = useSocket();

  // Join match room on mount
  useEffect(() => {
    if (socket && matchId) {
      socket.emit("join_match", { matchId });

      return () => {
        socket.emit("leave_match", { matchId });
      };
    }
  }, [socket, matchId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white p-4 md:p-8">
        <SkeletonLoader type="card" />
      </div>
    );
  }

  if (error || !match) {
    return (
      <div className="min-h-screen bg-white p-4 md:p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Match not found</h1>
          <p className="mt-2 text-gray-600">
            The match you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white">
        <MatchDetail matchId={matchId} match={match} />
      </div>
    </ErrorBoundary>
  );
}
