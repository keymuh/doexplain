"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { CreationInterface } from "@/components/CreationInterface";
import { ProjectWorkspace } from "@/components/ProjectWorkspace";
import { saveProject } from "@/lib/storage";
import { toast } from "sonner";

export default function Home() {
  const [generatedData, setGeneratedData] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStatus, setGenerationStatus] = useState("");
  const [progress, setProgress] = useState(0);

  const handleGenerate = async (inputData: any) => {
    setIsGenerating(true);
    setProgress(0);
    setGenerationStatus("Starting EduGuide engine...");
    setGeneratedData(null);
    const toastId = toast.loading("Starting EduGuide engine...");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: inputData.topic,
          options: inputData // Pass all options (type, length, style, etc.)
        })
      });

      if (!response.body) return;
      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let currentData: any = { topic: inputData.topic };
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        buffer += chunk;

        const lines = buffer.split("\n");
        // Keep the last line in the buffer as it might be incomplete
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.trim() === "") continue;
          try {
            const update = JSON.parse(line);
            setProgress(update.progress);
            setGenerationStatus(update.message);
            toast.loading(update.message, { id: toastId });

            if (update.researchData) currentData = { ...currentData, research: update.researchData };
            if (update.script) currentData = { ...currentData, script: update.script };
            if (update.deck) currentData = { ...currentData, deck: update.deck };
            if (update.audioUrl) currentData = { ...currentData, audioUrl: update.audioUrl };

            // Update state incrementally to show progress if needed, 
            // or just wait for final result. Here we update incrementally.
            setGeneratedData({ ...currentData });

          } catch (e) {
            console.error("Error parsing update", e);
          }
        }
      }

      // Save to history when done
      if (currentData.deck && currentData.script) {
        saveProject({
          topic: inputData.topic,
          deck: currentData.deck,
          script: currentData.script,
          research: currentData.research,
          audioUrl: currentData.audioUrl
        });
        toast.success("Explainer generated successfully!", { id: toastId });
      } else {
        toast.error("Generation incomplete.", { id: toastId });
      }

    } catch (error) {
      console.error("Generation failed", error);
      setGenerationStatus("Failed to generate.");
      toast.error("Failed to generate explainer.", { id: toastId });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 pb-20">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">

        {!generatedData?.deck ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="text-center mb-10 space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                DoExplainer
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Turn any topic into an engaging video, podcast, or presentation in seconds.
              </p>
            </div>

            <CreationInterface
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              progress={progress}
              status={generationStatus}
            />
          </div>
        ) : (
          <ProjectWorkspace
            topic={generatedData.topic}
            deck={generatedData.deck}
            script={generatedData.script}
            research={generatedData.research}
          />
        )}

      </div>
    </main>
  );
}
