// Match
export interface Match {
  id: string;
  homeTeam: {
    id: string;
    name: string;
    shortName: string;
  };
  awayTeam: {
    id: string;
    name: string;
    shortName: string;
  };
  homeScore: number;
  awayScore: number;
  minute: number;
  status:
    | "NOT_STARTED"
    | "FIRST_HALF"
    | "HALF_TIME"
    | "SECOND_HALF"
    | "FULL_TIME";
  startTime: string;
  events?: TimelineEvent[];
  statistics?: MatchStats;
}

// Timeline Event
export interface TimelineEvent {
  id: string;
  type: "GOAL" | "YELLOW_CARD" | "RED_CARD" | "SUBSTITUTION" | "FOUL" | "SHOT";
  minute: number;
  team: "home" | "away";
  player: string;
  assistPlayer?: string;
  description: string;
  timestamp: string;
}

// Match Stats
export interface MatchStats {
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  corners: { home: number; away: number };
  fouls: { home: number; away: number };
  yellowCards: { home: number; away: number };
  redCards: { home: number; away: number };
}

// Chat Message
export interface ChatMessage {
  id: string;
  username: string;
  content: string;
  timestamp: string;
}
