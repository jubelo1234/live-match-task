"use client";

import {
  SocketContextType,
  useSocketContext,
} from "@/app/providers/SocketProvider";

export function useSocket(): SocketContextType & {
  emit: (event: string, data?: unknown) => void;
  on: (event: string, callback: (...args: unknown[]) => void) => void;
  off: (event: string, callback: (...args: unknown[]) => void) => void;
} {
  const { socket, isConnected, isReconnecting, connectionError } =
    useSocketContext();

  const emit = (event: string, data?: unknown) => {
    if (socket) {
      socket.emit(event, data);
    }
  };

  const on = (event: string, callback: (...args: unknown[]) => void) => {
    if (socket) {
      socket.on(event, callback);
    }
  };

  const off = (event: string, callback: (...args: unknown[]) => void) => {
    if (socket) {
      socket.off(event, callback);
    }
  };

  return {
    socket,
    isConnected,
    isReconnecting,
    connectionError,
    emit,
    on,
    off,
  };
}
