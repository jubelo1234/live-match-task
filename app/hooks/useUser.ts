"use client";

import { useUserStore } from "@/app/store/userStore";

export function useUser() {
  const username = useUserStore((state) => state.username);
  const userId = useUserStore((state) => state.userId);
  const setUsername = useUserStore((state) => state.setUsername);

  return {
    username,
    userId,
    setUsername,
  };
}
