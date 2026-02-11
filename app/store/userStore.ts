"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserStore {
  username: string | null;
  userId: string | null;
  setUsername: (username: string) => void;
}

// Generate a unique user ID
function generateUserId() {
  return `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      username: null,
      userId: null,
      setUsername: (username: string) => {
        const currentUserId = get().userId;
        set({
          username,
          userId: currentUserId || generateUserId(),
        });
      },
    }),
    {
      name: "user-store",
    },
  ),
);
