"use client";

import { useEffect } from "react";
import { socket } from "./socket";
import { useGenerationStore } from "@/app/store/generation.store";
import { WSEvent } from "@/app/types/ws-events";
import { useGenerationWorker } from "./useGenerationWorker";

export function useGenerationSocket() {
  const { startGeneration } = useGenerationWorker();

  useEffect(() => {
    socket.connect();

    const onEvent = (e: WSEvent) => {
      const store = useGenerationStore.getState();
      switch (e.type) {
        case "GENERATION_PROGRESS":
          store.progress(e.id, e.progress);
          break;
        case "GENERATION_COMPLETE": {
          // Generate dummy data for completed generation
          const generation = store.generations.find((g) => g.id === e.id);
          const dummyData = {
            title: generation?.prompt || "Generated Track",
            description: `AI-generated music based on: ${generation?.prompt || ""}`,
            thumbnail:
              "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop",
          };
          store.complete(e.id, dummyData);
          break;
        }
        case "GENERATION_FAILED":
          {
            const generation = store.generations.find((g) => g.id === e.id);
            const dummyData = {
              title: generation?.prompt || "Generated Track",
              description: `Generation failed for: ${generation?.prompt || ""}`,
              thumbnail:
                "",
              error: e.error || "Error occurred",
            };

            store.failed(e.id, dummyData);
            break;
          }

        case "GENERATION_INVALID": {
          const generation = store.generations.find((g) => g.id === e.id);
          const dummyData = {
            title: generation?.prompt || "Generated Track",
            description: `Invalid prompt: ${generation?.prompt || ""}`,
            thumbnail:
              "",
            error: "Invalid prompt",
          };
          store.failed(e.id, dummyData);
          break;
        }

      }
    };

    socket.on("WS_EVENT", onEvent);

    // Also start worker generation when socket event is received
    socket.on("START_GENERATION", ({ id }: { id: string }) => {
      const generation = useGenerationStore
        .getState()
        .generations.find((g) => g.id === id);
      if (generation) {
        startGeneration(id, generation.prompt);
      }
    });

    return () => {
      socket.off("WS_EVENT", onEvent);
      socket.off("START_GENERATION");
      socket.disconnect();
    };
  }, [startGeneration]);
}
