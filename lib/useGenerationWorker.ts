"use client";

import { useEffect } from "react";
import { getGenerationWorker } from "./generationWorker";
import { useGenerationStore } from "@/app/store/generation.store";
// import { Generation } from "@/app/types/generation";

export function useGenerationWorker() {
  useEffect(() => {
    const worker = getGenerationWorker();
    const store = useGenerationStore.getState();
    
    // Listen for progress updates
    const unsubscribeProgress = worker.on(
      "GENERATION_PROGRESS",
      ({ id, progress }: { id: string; progress: number }) => {
        store.progress(id, progress);
      }
    );

    // Listen for completion
    const unsubscribeComplete = worker.on(
      "GENERATION_COMPLETE",
      ({ id, prompt }: { id: string; prompt: string }) => {
        // Generate dummy data for completed generation
        const dummyData = {
          title: prompt || "Generated Track",
          description: `AI-generated music based on: ${prompt || ""}`,
          thumbnail:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop",
        };
        store.complete(id, dummyData);
      }
    );

    // Listen for invalid prompt
    const unsubscribeInvalid = worker.on(
      "GENERATION_INVALID",
      ({ id }: { id: string; prompt: string }) => {
        const dummyData = {
          error: "Invalid prompt",
        };
        store.invalid(id, dummyData);
      }
    );

    // Listen for error
    const unsubscribeError = worker.on(
      "GENERATION_ERROR",
      ({ id, error }: { id: string; prompt: string; error: string }) => {
        const dummyData = {
          error: error || "Error occurred",
        };
        store.failed(id, dummyData);
      }
    );




    return () => {
      unsubscribeProgress();
      unsubscribeComplete();
      unsubscribeInvalid();
      unsubscribeError();

    };
  }, []);

  return {
    startGeneration: (id: string, prompt: string) => {
      const worker = getGenerationWorker();
      worker.startGeneration(id, prompt);
    },

    startInvalidGeneration: (id: string, prompt: string) => {
      const worker = getGenerationWorker();
      worker.startInvalidGeneration(id, prompt);
    },
    startErrorGeneration: (id: string, prompt: string) => {
      const worker = getGenerationWorker();
      worker.startErrorGeneration(id, prompt);
    },

    stopGeneration: (id: string) => {
      const worker = getGenerationWorker();
      worker.stopGeneration(id);
    },
  };
}
