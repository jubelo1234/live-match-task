"use client";

import { memo } from "react";
import { Match } from "@/app/types";
import { LiveBadge } from "./LiveBadge";
import { Clock } from "lucide-react";

interface MatchCardProps {
  match: Match;
  onClick: (id: string) => void;
}

// Helper function to determine if match is live
const isMatchLive = (status: Match["status"]) => {
  return status === "FIRST_HALF" || status === "SECOND_HALF";
};

// Helper function to determine if match is finished
const isMatchFinished = (status: Match["status"]) => {
  return status === "FULL_TIME";
};

// Helper function to determine if match is upcoming
const isMatchUpcoming = (status: Match["status"]) => {
  return status === "NOT_STARTED";
};

export const MatchCard = memo(function MatchCard({
  match,
  onClick,
}: MatchCardProps) {
  const isLive = isMatchLive(match.status);
  const isFinished = isMatchFinished(match.status);
  const isUpcoming = isMatchUpcoming(match.status);

  return (
    <button
      onClick={() => onClick(match.id)}
      className={`
        group relative w-full overflow-hidden rounded-xl border-2 bg-white p-6 text-left
        transition-all duration-300 hover:scale-[1.02] hover:shadow-xl
        ${isLive ? "border-green-500 shadow-lg shadow-green-100" : "border-gray-200 hover:border-gray-300"}
        ${isFinished ? "opacity-90" : ""}
      `}
    >
      {/* Background gradient for live matches */}
      {isLive && (
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-transparent to-transparent opacity-50" />
      )}

      {/* Header */}
      <div className="relative mb-6 flex items-center justify-between">
        <LiveBadge status={match.status} />
        {isLive && (
          <div className="flex items-center gap-2 rounded-full bg-gray-900 px-3 py-1">
            <div className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-sm font-bold text-white">
              {match.minute}&apos;
            </span>
          </div>
        )}
        {isUpcoming && (
          <div className="flex items-center gap-1.5 text-gray-600">
            <Clock className="h-4 w-4" />
            <span className="text-sm font-medium">
              {new Date(match.startTime).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
        )}
      </div>

      {/* Teams and Score */}
      <div className="relative space-y-4">
        {/* Home Team */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-700">
              {match.homeTeam.shortName}
            </div>
            <span className="text-lg font-bold text-gray-900 truncate">
              {match.homeTeam.name}
            </span>
          </div>
          <div
            key={`home-${match.homeScore}`}
            className={`
              ml-4 flex h-12 w-12 items-center justify-center rounded-lg font-bold
              transition-all duration-300
              ${isLive ? "bg-green-600 text-white shadow-lg animate-in zoom-in-50" : "bg-gray-100 text-gray-900"}
              ${isFinished ? "bg-gray-200" : ""}
            `}
          >
            <span className="text-2xl">{match.homeScore}</span>
          </div>
        </div>

        {/* Divider */}
        <div className="relative flex items-center">
          <div className="flex-1 border-t-2 border-dashed border-gray-200" />
          <span className="px-3 text-xs font-semibold text-gray-400">VS</span>
          <div className="flex-1 border-t-2 border-dashed border-gray-200" />
        </div>

        {/* Away Team */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-700">
              {match.awayTeam.shortName}
            </div>
            <span className="text-lg font-bold text-gray-900 truncate">
              {match.awayTeam.name}
            </span>
          </div>
          <div
            key={`away-${match.awayScore}`}
            className={`
              ml-4 flex h-12 w-12 items-center justify-center rounded-lg font-bold
              transition-all duration-300
              ${isLive ? "bg-green-600 text-white shadow-lg animate-in zoom-in-50" : "bg-gray-100 text-gray-900"}
              ${isFinished ? "bg-gray-200" : ""}
            `}
          >
            <span className="text-2xl">{match.awayScore}</span>
          </div>
        </div>
      </div>

      {/* Hover indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-blue-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </button>
  );
});
