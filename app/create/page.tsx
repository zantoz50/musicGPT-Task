"use client";

import { useGenerationStore } from "@/app/store/generation.store";
import { socket } from "@/lib/socket";
import { useGenerationSocket } from "@/lib/useGenerationStore";
import { useGenerationWorker } from "@/lib/useGenerationWorker";
import { useState } from "react";
import { PromptBox } from "../components/promt/PromtBox";
import { RecentGenerations } from "../components/recent/RecentGeneration";

export default function CreatePage() {
  useGenerationSocket();
  useGenerationWorker();

  const [prompt, setPrompt] = useState("");
  const submit = useGenerationStore((s) => s.submit);
  const { startGeneration, startInvalidGeneration, startErrorGeneration } =
    useGenerationWorker();

  const onSubmit = () => {
    if (!prompt.trim()) return;
    const id = submit(prompt);
    socket.emit("START_GENERATION", { id });

    if (prompt.toLowerCase() === "invalid") {
      startInvalidGeneration(id, prompt); // run worker invalid
      setPrompt("");
      return;
    }

    if (prompt.toLowerCase() === "error") {
      startErrorGeneration(id, prompt); // run worker error
      setPrompt("");
      return;
    }

    // Also start worker generation
    startGeneration(id, prompt);
    setPrompt("");
  };

  return (
    <>
      <div className="min-h-screen overflow-y-auto bg-[#030303] flex flex-col items-center px-[5%] py-[6%]">
        {/* Prompt Section */}
        <div className="w-full max-w-[800px] h-[256px] flex justify-center ">
          <div className="w-full max-w-[800px] h-full">
            <PromptBox
              value={prompt}
              onChange={setPrompt}
              onSubmit={onSubmit}
            />
          </div>
        </div>

        {/* Recent Generations Section */}
        <div className="w-full max-w-3xl pt-12">
          <RecentGenerations />
        </div>
      </div>
    </>
  );
}
