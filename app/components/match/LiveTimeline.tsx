"use client";

import { memo, useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { matchesEndpoints } from "@/app/endpoints/matches";
import { TimelineEvent } from "@/app/types";
import { useSocket } from "@/app/hooks/useSocket";
import { useQueryClient } from "@tanstack/react-query";
import {
  Goal,
  AlertCircle,
  AlertTriangle,
  ArrowRightLeft,
  Target,
  Zap,
} from "lucide-react";

interface LiveTimelineProps {
  matchId: string;
}

const eventIcons = {
  GOAL: Goal,
  YELLOW_CARD: AlertCircle,
  RED_CARD: AlertTriangle,
  SUBSTITUTION: ArrowRightLeft,
  SHOT: Target,
  FOUL: Zap,
};

const eventColors = {
  GOAL: "from-green-50 to-green-100 border-green-200",
  YELLOW_CARD: "from-yellow-50 to-yellow-100 border-yellow-200",
  RED_CARD: "from-red-50 to-red-100 border-red-200",
  SUBSTITUTION: "from-blue-50 to-blue-100 border-blue-200",
  SHOT: "from-purple-50 to-purple-100 border-purple-200",
  FOUL: "from-orange-50 to-orange-100 border-orange-200",
};

const eventIconColors = {
  GOAL: "text-green-600",
  YELLOW_CARD: "text-yellow-600",
  RED_CARD: "text-red-600",
  SUBSTITUTION: "text-blue-600",
  SHOT: "text-purple-600",
  FOUL: "text-orange-600",
};

function TimelineEventItem({ event }: { event: TimelineEvent }) {
  const Icon = eventIcons[event.type] || AlertCircle; // Fallback icon for unknown types
  const teamLabel = event.team === "home" ? "Home" : "Away";
  const teamColor = event.team === "home" ? "text-blue-600" : "text-red-600";

  // Fallback colors for unknown event types
  const eventColor =
    eventColors[event.type] || "from-gray-50 to-gray-100 border-gray-200";
  const iconColor = eventIconColors[event.type] || "text-gray-600";

  return (
    <div className="relative pl-8 pb-4 last:pb-0">
      {/* Timeline line */}
      <div className="absolute left-3 top-0 h-full w-0.5 bg-gradient-to-b from-gray-300 to-transparent" />

      {/* Event dot */}
      <div className="absolute left-0 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-white ring-2 ring-gray-300 shadow-sm">
        <div className="h-2 w-2 rounded-full bg-gray-400" />
      </div>

      <div
        className={`animate-in fade-in slide-in-from-bottom-2 rounded-xl border bg-gradient-to-br p-4 shadow-md duration-300 ${eventColor}`}
      >
        <div className="flex items-start gap-3">
          <div className={`rounded-lg bg-white p-2 shadow-sm ${iconColor}`}>
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="font-bold text-gray-900">{event.player}</p>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-gray-700 shadow-sm">
                {event.minute}&apos;
              </span>
            </div>
            <p className={`text-sm font-medium ${teamColor}`}>{teamLabel}</p>
            {event.assistPlayer && (
              <p className="text-xs text-gray-600">
                Assist: {event.assistPlayer}
              </p>
            )}
            <p className="mt-2 text-sm text-gray-700">{event.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const MemoizedTimelineEventItem = memo(TimelineEventItem);

export function LiveTimeline({ matchId }: LiveTimelineProps) {
  const [visibleCount, setVisibleCount] = useState(20);

  const { data: events = [], isLoading } = useQuery({
    queryKey: ["match-timeline", matchId],
    queryFn: () => matchesEndpoints.getMatchTimeline(matchId),
    staleTime: 5 * 1000,
  });

  const { socket } = useSocket();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!socket) return;

    const handleMatchEvent = () => {
      queryClient.invalidateQueries({
        queryKey: ["match-timeline", matchId],
      });
    };

    socket.on("match_event", handleMatchEvent);

    return () => {
      socket.off("match_event", handleMatchEvent);
    };
  }, [socket, matchId, queryClient]);

  // Reverse events to show latest first
  const reversedEvents = [...events].reverse();
  const visibleEvents = reversedEvents.slice(0, visibleCount);
  const hasMore = visibleCount < reversedEvents.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 20);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 animate-pulse rounded-xl bg-gray-100" />
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl bg-gray-50">
        <p className="text-gray-500">No events yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {visibleEvents.map((event) => (
        <MemoizedTimelineEventItem key={event.id} event={event} />
      ))}

      {hasMore && (
        <div className="pt-0">
          <button
            onClick={handleLoadMore}
            className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition-all hover:border-gray-300 hover:bg-gray-50 hover:shadow-md"
          >
            Load More Events ({reversedEvents.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
