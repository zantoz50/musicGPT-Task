/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Generation } from "@/app/types/generation";

export interface GenerationWorkerMessage {
  type:
    | "GET_DUMMY_DATA"
    | "START_GENERATION"
    | "STOP_GENERATION"
    | "GET_GENERATIONS"
    | "DUMMY_DATA"
    | "GENERATION_PROGRESS"
    | "GENERATION_COMPLETE"
    | "GENERATIONS_UPDATE"
    | "GENERATION_INVALID"   
    | "GENERATION_ERROR";    

  payload?: any;
}

export class GenerationWorkerManager {
  private worker: Worker | null = null;
  private listeners: Map<string, Set<(data: any) => void>> = new Map();

  constructor() {
    if (typeof window !== "undefined") {
      this.worker = new Worker("/generation.worker.js");
      this.worker.onmessage = (event) => {
        const { type, payload } = event.data;
        const listeners = this.listeners.get(type);
        if (listeners) {
          listeners.forEach((listener) => listener(payload));
        }
      };
    }
  }

  on(type: string, callback: (data: any) => void) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    this.listeners.get(type)!.add(callback);

    return () => {
      const listeners = this.listeners.get(type);
      if (listeners) {
        listeners.delete(callback);
      }
    };
  }

  postMessage(type: string, payload?: any) {
    if (this.worker) {
      this.worker.postMessage({ type, payload });
    }
  }

  getDummyData(): Promise<Generation[]> {
    return new Promise((resolve) => {
      const unsubscribe = this.on("DUMMY_DATA", (data) => {
        unsubscribe();
        resolve(data);
      });
      this.postMessage("GET_DUMMY_DATA");
    });
  }

  startGeneration(id: string, prompt: string) {
    this.postMessage("START_GENERATION", { id, prompt });
  }

  stopGeneration(id: string) {
    this.postMessage("STOP_GENERATION", { id });
  }

  startInvalidGeneration(id: string, prompt: string) {
    this.postMessage("GENERATION_INVALID", { id, prompt });
  }

  startErrorGeneration(id: string, prompt: string, error = "Error occurred") {
    this.postMessage("GENERATION_ERROR", { id, prompt, error });
  }

  destroy() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.listeners.clear();
  }
}

// Singleton instance
let workerInstance: GenerationWorkerManager | null = null;

export function getGenerationWorker(): GenerationWorkerManager {
  if (!workerInstance && typeof window !== "undefined") {
    workerInstance = new GenerationWorkerManager();
  }
  return workerInstance!;
}



