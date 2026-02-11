"use client";

import { memo } from "react";
import { Match } from "@/app/types";

interface LiveBadgeProps {
  status: Match["status"];
}

export const LiveBadge = memo(function LiveBadge({ status }: LiveBadgeProps) {
  const isLive = status === "FIRST_HALF" || status === "SECOND_HALF";
  const isFinished = status === "FULL_TIME";
  const isUpcoming = status === "NOT_STARTED";
  const isHalfTime = status === "HALF_TIME";

  if (isLive) {
    return (
      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 border border-green-200 rounded-full">
        <div className="h-2 w-2 bg-green-600 rounded-full animate-pulse" />
        <span className="text-xs font-semibold text-green-700">LIVE</span>
      </div>
    );
  }

  if (isHalfTime) {
    return (
      <div className="inline-flex items-center px-3 py-1 bg-yellow-50 border border-yellow-200 rounded-full">
        <span className="text-xs font-semibold text-yellow-700">HALF TIME</span>
      </div>
    );
  }

  if (isUpcoming) {
    return (
      <div className="inline-flex items-center px-3 py-1 bg-blue-50 border border-blue-200 rounded-full">
        <span className="text-xs font-semibold text-blue-700">UPCOMING</span>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="inline-flex items-center px-3 py-1 bg-gray-50 border border-gray-200 rounded-full">
        <span className="text-xs font-semibold text-gray-700">FINISHED</span>
      </div>
    );
  }

  return null;
});
