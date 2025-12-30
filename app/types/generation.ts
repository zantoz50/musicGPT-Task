// types/generation.ts
export type GenerationStatus =
  | "empty"
  | "error"
  | "pending"
  | "generating"
  | "completed"
  | "failed" | "invalid";


export interface Generation {
  id: string;
  prompt: string;
  progress: number;
  status: GenerationStatus;
  createdAt: number;
  error?: string;
  title?: string;
  description?: string;
  thumbnail?: string;
}
