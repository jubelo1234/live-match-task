"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useSocket } from "@/app/hooks/useSocket";
import { useUser } from "@/app/hooks/useUser";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { SkeletonLoader } from "@/app/components/shared/SkeletonLoader";
import { ChatMessage as ChatMessageType } from "@/app/types";
import { MessageCircle } from "lucide-react";

interface LiveChatProps {
  matchId: string;
}

export default function LiveChat({ matchId }: LiveChatProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set());
  const [isJoined, setIsJoined] = useState(false);
  const { socket, isConnected } = useSocket();
  const { username, userId } = useUser();

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (!socket || !isConnected || !username || !userId) return;

    socket.emit("join_chat", { matchId, userId, username });
    setIsJoined(true);

    return () => {
      socket.emit("leave_chat", { matchId, userId });
      setIsJoined(false);
    };
  }, [socket, isConnected, matchId, username, userId]);

  useEffect(() => {
    if (!socket) return;

    const handleChatMessage = (data: {
      matchId: string;
      userId: string;
      username: string;
      message: string;
      timestamp: string;
    }) => {
      const newMessage: ChatMessageType = {
        id: `${data.userId}-${data.timestamp}`,
        username: data.username,
        content: data.message,
        timestamp: data.timestamp,
      };
      setMessages((prev) => [...prev, newMessage]);
    };

    const handleTypingIndicator = (data: {
      matchId: string;
      userId: string;
      username: string;
      isTyping: boolean;
    }) => {
      if (data.userId === userId) return;

      setTypingUsers((prev) => {
        const next = new Set(prev);
        if (data.isTyping) {
          next.add(data.username);
        } else {
          next.delete(data.username);
        }
        return next;
      });
    };

    socket.on("chat_message", handleChatMessage);
    socket.on("typing_indicator", handleTypingIndicator);

    return () => {
      socket.off("chat_message", handleChatMessage);
      socket.off("typing_indicator", handleTypingIndicator);
    };
  }, [socket, userId]);

  const handleSendMessage = async (content: string) => {
    console.log("handleSendMessage called with:", {
      content,
      username,
      userId,
      matchId,
    });

    if (!socket || !username || !userId) {
      throw new Error("Not connected to chat");
    }

    socket.emit("send_message", {
      matchId,
      userId,
      username,
      message: content,
    });
  };

  if (!isConnected) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-gray-50 p-4">
        <div className="animate-pulse text-gray-400">
          <MessageCircle className="h-12 w-12" />
        </div>
        <p className="mt-4 text-gray-600">Connecting to chat...</p>
      </div>
    );
  }

  if (!username) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-gray-50 p-4">
        <MessageCircle className="h-12 w-12 text-gray-400" />
        <p className="mt-4 text-center text-gray-600">
          Please set a username to join chat
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
        <div className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5 text-green-600" />
          <h3 className="text-lg font-bold text-gray-900">Live Chat</h3>
          {isJoined && (
            <span className="ml-auto flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
              <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-600" />
              Online
            </span>
          )}
        </div>
      </div>

      {/* Messages container */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        {!isJoined ? (
          <div className="space-y-4 p-4">
            <SkeletonLoader type="message" />
            <SkeletonLoader type="message" />
            <SkeletonLoader type="message" />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex h-full items-center justify-center p-4">
            <div className="text-center">
              <MessageCircle className="mx-auto h-12 w-12 text-gray-300" />
              <p className="mt-4 text-gray-500">
                No messages yet. Start the conversation!
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-1 p-4">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {typingUsers.size > 0 && (
              <div className="flex items-center gap-2 px-4 py-2 text-sm text-gray-500">
                <div className="flex gap-1">
                  <div
                    className="h-2 w-2 animate-bounce rounded-full bg-gray-400"
                    style={{ animationDelay: "0ms" }}
                  />
                  <div
                    className="h-2 w-2 animate-bounce rounded-full bg-gray-400"
                    style={{ animationDelay: "150ms" }}
                  />
                  <div
                    className="h-2 w-2 animate-bounce rounded-full bg-gray-400"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
                <span>
                  {Array.from(typingUsers).join(", ")}{" "}
                  {typingUsers.size === 1 ? "is" : "are"} typing...
                </span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <ChatInput matchId={matchId} onSendMessage={handleSendMessage} />
    </div>
  );
}
