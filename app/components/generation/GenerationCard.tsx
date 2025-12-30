"use client";

import { GeneratingState } from "./GeneratingState";
import { CompletedState } from "./CompletedState";
import { FailedState } from "./FailedState";
import { InvalidState } from "./InvalidState";
import { Generation } from "@/app/types/generation";

export function GenerationCard({ g }: { g: Generation }) {
  if (g.status === "generating" || g.status === "pending")
    return <GeneratingState progress={g.progress} status="generating" prompt={g.prompt} />;
  if (g.status === "completed")
    return (
      <CompletedState
        prompt={g.prompt}
        title={g.title}
        description={g.description}
        thumbnail={g.thumbnail}
      />
    );
  if (g.status === "invalid")
    return <InvalidState prompt={g.prompt} />;
  if (g.status === "failed" || g.status === "error")
    return <FailedState error={g.error || "Generation failed"} prompt={g.prompt} />;
  return null;
}