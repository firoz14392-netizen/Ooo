import type { AffectionNickname, GirlfriendMoodId } from "./data/girlfriendMoods";

export interface AppConfig {
  apiKey?: string;
  userName: string;
  assistantName: string;
  systemPrompt: string;
  voiceName?: string;
  activeTopicOrScript?: string;
  girlfriendMode?: boolean;
  girlfriendMood?: GirlfriendMoodId;
  affectionNickname?: AffectionNickname;
}

export type AppState = "idle" | "listening" | "processing" | "speaking" | "reconnecting";
