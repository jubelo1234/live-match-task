"use client";

import { useEffect, lazy, Suspense } from "react";
import { Match } from "@/app/types";
import { useSocket } from "@/app/hooks/useSocket";
import { useQueryClient } from "@tanstack/react-query";
import { LiveTimeline } from "./LiveTimeline";
import { MatchStats } from "./MatchStats";
import { ArrowLeft, Clock } from "lucide-react";
import Link from "next/link";
import { SkeletonLoader } from "@/app/components/shared/SkeletonLoader";

const LiveChat = lazy(() => import("@/app/components/chat/LiveChat"));

interface MatchDetailProps {
  matchId: string;
  match: Match;
}

export function MatchDetail({ matchId, match }: MatchDetailProps) {
  const { socket } = useSocket();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!socket) return;

    socket.emit("subscribe_match", { matchId });

    const handleScoreUpdate = () => {
      queryClient.invalidateQueries({
        queryKey: ["match", matchId],
      });
    };

    const handleMatchEvent = () => {
      queryClient.invalidateQueries({
        queryKey: ["match", matchId],
      });
    };

    const handleStatsUpdate = () => {
      queryClient.invalidateQueries({
        queryKey: ["match", matchId],
      });
    };

    const handleStatusChange = () => {
      queryClient.invalidateQueries({
        queryKey: ["match", matchId],
      });
    };

    socket.on("score_update", handleScoreUpdate);
    socket.on("match_event", handleMatchEvent);
    socket.on("stats_update", handleStatsUpdate);
    socket.on("status_change", handleStatusChange);

    return () => {
      socket.off("score_update", handleScoreUpdate);
      socket.off("match_event", handleMatchEvent);
      socket.off("stats_update", handleStatsUpdate);
      socket.off("status_change", handleStatusChange);
      socket.emit("unsubscribe_match", { matchId });
    };
  }, [socket, matchId, queryClient]);

  const isLive =
    match.status === "FIRST_HALF" || match.status === "SECOND_HALF";
  const isHalfTime = match.status === "HALF_TIME";

  const statusConfig = {
    NOT_STARTED: { text: "UPCOMING", color: "bg-blue-500" },
    FIRST_HALF: { text: "1ST HALF", color: "bg-green-500" },
    HALF_TIME: { text: "HALF TIME", color: "bg-yellow-500" },
    SECOND_HALF: { text: "2ND HALF", color: "bg-green-500" },
    FULL_TIME: { text: "FULL TIME", color: "bg-gray-500" },
  };

  const currentStatus = statusConfig[match.status];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header with Back Button */}
      <div className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-gray-600 transition-all hover:bg-gray-100 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Back to Matches</span>
          </Link>
        </div>
      </div>

      {/* Score Board - Premium Design */}
      <div className="border-b border-gray-200 bg-gradient-to-r from-white via-gray-50 to-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Status Badge */}
          <div className="mb-6 flex items-center justify-center gap-3">
            <div
              className={`flex items-center gap-2 rounded-full ${currentStatus.color} px-4 py-2 shadow-lg`}
            >
              {isLive && (
                <div className="h-2 w-2 animate-pulse rounded-full bg-white" />
              )}
              <span className="text-sm font-bold uppercase tracking-wider text-white">
                {currentStatus.text}
              </span>
            </div>
            {(isLive || isHalfTime) && (
              <div className="flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 shadow-md">
                <Clock className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-bold text-gray-900">
                  {match.minute}&apos;
                </span>
              </div>
            )}
          </div>

          {/* Teams and Score */}
          <div className="flex items-center justify-center gap-8 md:gap-16">
            {/* Home Team */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-2xl font-bold text-white shadow-xl ring-4 ring-blue-100">
                {match.homeTeam.shortName}
              </div>
              <h2 className="text-center text-xl font-bold text-gray-900 md:text-2xl">
                {match.homeTeam.name}
              </h2>
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-2xl ring-2 ring-gray-200">
                <span className="text-5xl font-black text-gray-900">
                  {match.homeScore}
                </span>
              </div>
            </div>

            {/* VS Separator */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 shadow-md">
                <span className="text-sm font-bold text-gray-600">VS</span>
              </div>
            </div>

            {/* Away Team */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-600 text-2xl font-bold text-white shadow-xl ring-4 ring-red-100">
                {match.awayTeam.shortName}
              </div>
              <h2 className="text-center text-xl font-bold text-gray-900 md:text-2xl">
                {match.awayTeam.name}
              </h2>
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 shadow-2xl ring-2 ring-gray-200">
                <span className="text-5xl font-black text-gray-900">
                  {match.awayScore}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left: Timeline */}
          <div className="lg:col-span-1">
            <div className=" h-[700px] overflow-auto rounded-2xl border border-gray-200 bg-white shadow-lg">
              <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
                <h3 className="text-lg font-bold text-gray-900">
                  Match Events
                </h3>
              </div>
              <div className="p-6 ">
                <LiveTimeline matchId={matchId} />
              </div>
            </div>
          </div>

          {/* Center: Stats */}
          <div className="lg:col-span-1">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
              <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
                <h3 className="text-lg font-bold text-gray-900">Statistics</h3>
              </div>
              <div className="p-6">
                <MatchStats matchId={matchId} />
              </div>
            </div>
          </div>

          {/* Right: Chat */}
          <div className="lg:col-span-1">
            <div className="h-[700px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
              <Suspense
                fallback={
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900">
                      Live Chat
                    </h3>
                    <div className="mt-4 space-y-3">
                      <SkeletonLoader type="message" />
                      <SkeletonLoader type="message" />
                    </div>
                  </div>
                }
              >
                <LiveChat matchId={matchId} />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
