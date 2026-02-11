"use client";

import { useState, useEffect } from "react";
import { useUser } from "@/app/hooks/useUser";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";

export function UsernamePrompt() {
  const { username, setUsername } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    if (!username) {
      setIsOpen(true);
    }
  }, [username]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setUsername(inputValue.trim());
      setIsOpen(false);
    }
  };

  if (!isOpen || username) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <h2 className="mb-4 text-xl font-bold text-gray-900">
          Welcome to Live Match Center
        </h2>
        <p className="mb-4 text-sm text-gray-600">
          Please enter a username to join the chat
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            placeholder="Enter your username"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            maxLength={20}
            required
            autoFocus
          />
          <Button type="submit" className="w-full">
            Continue
          </Button>
        </form>
      </div>
    </div>
  );
}
