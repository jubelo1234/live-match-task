"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Send } from "lucide-react";
import { useSocket } from "@/app/hooks/useSocket";
import { useUser } from "@/app/hooks/useUser";

const chatMessageSchema = z.object({
  content: z
    .string()
    .min(1, "Message cannot be empty")
    .max(500, "Message must be less than 500 characters"),
});

type ChatMessageFormData = z.infer<typeof chatMessageSchema>;

interface ChatInputProps {
  matchId: string;
  onSendMessage: (content: string) => Promise<void>;
}

export default function ChatInput({ matchId, onSendMessage }: ChatInputProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isTypingRef = useRef(false);
  const { socket } = useSocket();
  const { username, userId } = useUser();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
  } = useForm<ChatMessageFormData>({
    resolver: zodResolver(chatMessageSchema),
    defaultValues: {
      content: "",
    },
  });

  const content = watch("content");

  // Handle typing indicators when content changes
  useEffect(() => {
    if (!socket || !username || !userId || !content) return;

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    if (!isTypingRef.current && content.length > 0) {
      socket.emit("typing_start", { matchId, userId, username });
      isTypingRef.current = true;
    }

    typingTimeoutRef.current = setTimeout(() => {
      if (socket && userId && isTypingRef.current) {
        socket.emit("typing_stop", { matchId, userId });
        isTypingRef.current = false;
      }
    }, 1000);

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [content, socket, matchId, username, userId]);

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      if (socket && userId && isTypingRef.current) {
        socket.emit("typing_stop", { matchId, userId });
      }
    };
  }, [socket, matchId, userId]);

  const onSubmit = async (data: ChatMessageFormData) => {
    setIsSubmitting(true);
    setError(null);

    if (socket && userId && isTypingRef.current) {
      socket.emit("typing_stop", { matchId, userId });
      isTypingRef.current = false;
    }

    try {
      // Trim the content before sending
      const trimmedContent = data.content.trim();
      if (!trimmedContent) {
        setError("Message cannot be empty");
        return;
      }

      await onSendMessage(trimmedContent);
      reset();
    } catch (err) {
      console.error("Error sending message:", err);
      const errorMessage =
        err instanceof Error ? err.message : "Failed to send message";
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="border-t border-gray-200 bg-white p-4"
    >
      <div className="flex gap-2">
        <Input
          {...register("content")}
          placeholder="Type a message..."
          disabled={isSubmitting}
          maxLength={500}
          className="flex-1 border-gray-300 bg-white text-gray-900 placeholder:text-gray-400 focus:border-green-500 focus:ring-green-500/20"
          aria-label="Send message"
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          size="icon"
          className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-md"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>

      {content && content.length > 0 && (
        <div className="mt-2 text-right text-xs text-gray-500">
          {content.length}/500
        </div>
      )}

      {errors.content && (
        <div className="mt-2 text-sm text-red-600">
          {errors.content.message}
        </div>
      )}

      {error && <div className="mt-2 text-sm text-red-600">{error}</div>}
    </form>
  );
}
