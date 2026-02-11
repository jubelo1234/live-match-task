"use client";

export function SkeletonMatchCard() {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="h-6 w-24 bg-gray-200 rounded" />
        <div className="h-6 w-12 bg-gray-200 rounded" />
      </div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex-1">
          <div className="h-5 w-32 bg-gray-200 rounded mb-2" />
        </div>
        <div className="h-8 w-16 bg-gray-200 rounded" />
        <div className="flex-1 text-right">
          <div className="h-5 w-32 bg-gray-200 rounded ml-auto" />
        </div>
      </div>
      <div className="h-4 w-20 bg-gray-200 rounded" />
    </div>
  );
}

export function SkeletonTimeline() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="flex gap-4 animate-pulse">
          <div className="h-8 w-8 bg-gray-200 rounded-full flex-shrink-0" />
          <div className="flex-1">
            <div className="h-4 w-24 bg-gray-200 rounded mb-2" />
            <div className="h-4 w-32 bg-gray-200 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkeletonChatMessage() {
  return (
    <div className="flex gap-3 animate-pulse mb-4">
      <div className="h-8 w-8 bg-gray-200 rounded-full flex-shrink-0" />
      <div className="flex-1">
        <div className="h-4 w-24 bg-gray-200 rounded mb-2" />
        <div className="h-4 w-full bg-gray-200 rounded mb-1" />
        <div className="h-4 w-3/4 bg-gray-200 rounded" />
      </div>
    </div>
  );
}

interface SkeletonLoaderProps {
  type: "card" | "timeline" | "message";
}

export function SkeletonLoader({ type }: SkeletonLoaderProps) {
  switch (type) {
    case "card":
      return <SkeletonMatchCard />;
    case "timeline":
      return <SkeletonTimeline />;
    case "message":
      return <SkeletonChatMessage />;
    default:
      return null;
  }
}
