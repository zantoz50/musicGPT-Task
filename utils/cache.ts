import { Generation } from "@/app/types/generation";

const KEY = "music_generations_v1";

export const GenerationCache = {
  load(): Generation[] {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  save(generations: Generation[]) {
    if (typeof window === "undefined") return;
    localStorage.setItem(KEY, JSON.stringify(generations));
  },

  clear() {
    if (typeof window === "undefined") return;
    localStorage.removeItem(KEY);
  },
};

// const cached = GenerationCache.load();
// set({ generations: cached });
