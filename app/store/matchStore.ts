"use client";

import { create } from "zustand";

interface MatchFilters {
  status: "live" | "upcoming" | "finished" | "all";
}

interface MatchStore {
  selectedMatchId: string | null;
  setSelectedMatchId: (id: string | null) => void;
  filters: MatchFilters;
  setFilters: (filters: MatchFilters) => void;
}

export const useMatchStore = create<MatchStore>((set) => ({
  selectedMatchId: null,
  setSelectedMatchId: (id: string | null) => set({ selectedMatchId: id }),
  filters: { status: "all" },
  setFilters: (filters: MatchFilters) => set({ filters }),
}));
