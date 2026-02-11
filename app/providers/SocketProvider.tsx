"use client";

import {
  createContext,
  ReactNode,
  useEffect,
  useState,
  useContext,
} from "react";
import { io, Socket } from "socket.io-client";

export interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  isReconnecting: boolean;
  connectionError: string | null;
}

export const SocketContext = createContext<SocketContextType | undefined>(
  undefined,
);

const defaultContextValue: SocketContextType = {
  socket: null,
  isConnected: false,
  isReconnecting: false,
  connectionError: null,
};

export function SocketProvider({ children }: { children: ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  useEffect(() => {
    const socketUrl =
      process.env.NEXT_PUBLIC_SOCKET_URL ||
      "https://profootball.srv883830.hstgr.cloud";

    console.log("🔌 Attempting to connect to Socket.IO:", socketUrl);

    const newSocket = io(socketUrl, {
      reconnection: true,
      reconnectionDelay: 2000,
      reconnectionDelayMax: 10000,
      reconnectionAttempts: 10,
      timeout: 20000,
      transports: ["polling", "websocket"], // Try polling first, then upgrade to websocket
      autoConnect: true,
      forceNew: true,
    });

    newSocket.on("connect", () => {
      console.log("✅ Socket.IO connected successfully");
      setIsConnected(true);
      setIsReconnecting(false);
      setConnectionError(null);
    });

    newSocket.on("disconnect", (reason) => {
      console.log("❌ Socket.IO disconnected:", reason);
      setIsConnected(false);
      if (reason === "io server disconnect") {
        // Server disconnected, try to reconnect manually
        newSocket.connect();
      }
    });

    newSocket.on("connect_error", (error) => {
      console.error("🔴 Socket.IO connection error:", error.message);
      setConnectionError(error.message);
      setIsConnected(false);
    });

    newSocket.on("reconnect_attempt", (attemptNumber) => {
      console.log(`🔄 Reconnection attempt ${attemptNumber}...`);
      setIsReconnecting(true);
    });

    newSocket.on("reconnect", (attemptNumber) => {
      console.log(`✅ Reconnected after ${attemptNumber} attempts`);
      setIsReconnecting(false);
      setIsConnected(true);
      setConnectionError(null);
    });

    newSocket.on("reconnect_failed", () => {
      console.error("❌ Reconnection failed after all attempts");
      setIsReconnecting(false);
      setConnectionError("Failed to connect to real-time server");
    });

    setSocket(newSocket);

    return () => {
      console.log("🔌 Disconnecting Socket.IO");
      newSocket.disconnect();
    };
  }, []);

  return (
    <SocketContext.Provider
      value={{ socket, isConnected, isReconnecting, connectionError }}
    >
      {children}
    </SocketContext.Provider>
  );
}

export function useSocketContext() {
  const context = useContext(SocketContext);
  if (context === undefined) {
    return defaultContextValue;
  }
  return context;
}
