"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { ExplainerGenerator } from "@/components/ExplainerGenerator";
// import { ProjectWorkspace } from "@/components/ProjectWorkspace"; // Replaced by VideoPlayerLayout
import { VideoPlayerLayout } from "@/components/VideoPlayerLayout";
import { LandingPage } from "@/components/LandingPage";
import { saveProject } from "@/lib/storage";
import { toast } from "sonner";

export default function Home() {
  const [generatedData, setGeneratedData] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStatus, setGenerationStatus] = useState("");
  const [progress, setProgress] = useState(0);

  // New State for Landing Page
  const [showLanding, setShowLanding] = useState(true);
  const [initialTopic, setInitialTopic] = useState("");

  const handleStartCreate = (topic: string = "") => {
    setInitialTopic(topic);
    setShowLanding(false);
  };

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

  // 1. Show Video Player Layout if data exists
  if (generatedData?.deck) {
    return (
      <VideoPlayerLayout
        title={generatedData.topic}
        deck={generatedData.deck}
        audioUrl={generatedData.audioUrl}
      // script={generatedData.script} // Can be added later if needed
      // research={generatedData.research} // Can be added later if needed
      />
    );
  }

  // 2. Show Landing Page initially
  if (showLanding) {
    return <LandingPage onStartCreate={handleStartCreate} />;
  }

  // 3. Show Explainer Generator (New Creation Interface)
  return (
    <main className="min-h-screen bg-[#0F1014] text-white selection:bg-blue-500/30 pb-20">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex flex-col items-center justify-center min-h-[60vh]">

          <ExplainerGenerator
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
            progress={progress}
            status={generationStatus}
            initialTopic={initialTopic}
          />
        </div>
      </div>
    </main>
  );
}
