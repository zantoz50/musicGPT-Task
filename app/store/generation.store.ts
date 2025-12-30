import { create } from "zustand";
import { Generation } from "../types/generation";

interface GenerationStore {
  generations: Generation[];
  activeId?: string;
  isLoadingMore: boolean;
  submit(prompt: string): string;
  progress(id: string, progress: number): void;
  complete(id: string, data?: Partial<Generation>): void;
  failed(id: string, data?: Partial<Generation>): void;
  invalid(id: string, data?: Partial<Generation>): void;
  setLoadingMore(loading: boolean): void;
}

export const useGenerationStore = create<GenerationStore>((set) => ({
  generations: [],
  activeId: undefined,
  isLoadingMore: false,

  submit: (prompt) => {
    const id = crypto.randomUUID();
    set((s) => ({
      activeId: id,
      generations: [
        {
          id,
          prompt,
          progress: 0,
          status: "pending",
          createdAt: Date.now(),
        },
        ...s.generations,
      ],
    }));
    return id;
  },

  progress: (id, progress) =>
    set((s) => ({
      generations: s.generations.map((g) =>
        g.id === id ? { ...g, progress, status: "generating" } : g
      ),
    })),

  complete: (id, data?: Partial<Generation>) =>
    set((s) => ({
      activeId: undefined,
      generations: s.generations.map((g) =>
        g.id === id
          ? {
            ...g,
            progress: 100,
            status: "completed",
            ...data,
          }
          : g
      ),
    })),

  failed: (id, data?: Partial<Generation>) =>
    set((s) => ({
      activeId: undefined,
      generations: s.generations.map((g) =>
        g.id === id
          ? {
              ...g,
              progress: 0,
              status: "failed",
              ...data,
            }
          : g
      ),
    })),

  invalid: (id, data?: Partial<Generation>) =>
    set((s) => ({
      activeId: undefined,
      generations: s.generations.map((g) =>
        g.id === id
          ? {
              ...g,
              progress: 0,
              status: "invalid",
              ...data,
            }
          : g
      ),
    })),

  setLoadingMore: (loading) => set({ isLoadingMore: loading }),
}));
