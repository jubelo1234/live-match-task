"use client";

import { useSocket } from "@/app/hooks/useSocket";
import { WifiOff } from "lucide-react";

export function ReconnectingBar() {
  const { isReconnecting, isConnected, connectionError } = useSocket();

  // Show reconnecting state
  if (isReconnecting) {
    return (
      <div className="fixed top-0 left-0 right-0 z-50 bg-yellow-50 border-b border-yellow-200 px-4 py-3 animate-in fade-in duration-300">
        <div className="flex items-center justify-center gap-2">
          <div className="h-2 w-2 bg-yellow-500 rounded-full animate-pulse" />
          <p className="text-sm font-medium text-yellow-800">
            Reconnecting to live updates...
          </p>
        </div>
      </div>
    );
  }

  // Show connection error
  if (connectionError && !isConnected) {
    return (
      <div className="fixed top-0 left-0 right-0 z-50 bg-red-50 border-b border-red-200 px-4 py-3 animate-in fade-in duration-300">
        <div className="flex items-center justify-center gap-2">
          <WifiOff className="h-4 w-4 text-red-600" />
          <p className="text-sm font-medium text-red-800">
            Unable to connect to live updates. Data may not be real-time.
          </p>
        </div>
      </div>
    );
  }

  // Show success message briefly when connected
  if (isConnected && !isReconnecting) {
    return null; // Don't show anything when connected normally
  }

  return null;
}
