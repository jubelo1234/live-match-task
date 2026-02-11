"use client";

import { memo } from "react";
import { ChatMessage as ChatMessageType } from "@/app/types";
import { formatDistanceToNow } from "date-fns";

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage = memo(function ChatMessage({ message }: ChatMessageProps) {
  const timeAgo = formatDistanceToNow(new Date(message.timestamp), {
    addSuffix: true,
  });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 group rounded-lg bg-white px-4 py-3 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-baseline gap-2">
        <span className="font-bold text-blue-600">{message.username}</span>
        <span className="text-xs text-gray-500">{timeAgo}</span>
      </div>
      <p className="mt-1 break-words text-gray-700">{message.content}</p>
    </div>
  );
});

export default ChatMessage;
