"use client";

import dynamic from "next/dynamic";
import { ErrorBoundary } from "@/app/components/shared/ErrorBoundary";

const MatchDashboard = dynamic(
  () =>
    import("@/app/components/match/MatchDashboard").then(
      (mod) => mod.MatchDashboard,
    ),
  {
    loading: () => (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 animate-pulse rounded-lg bg-gray-200" />
        ))}
      </div>
    ),
  },
);

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Live Matches</h1>
          <p className="text-gray-600 mt-2">
            Follow all matches in real-time with live scores and updates
          </p>
        </div>
        <ErrorBoundary>
          <MatchDashboard />
        </ErrorBoundary>
      </div>
    </main>
  );
}
