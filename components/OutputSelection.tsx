"use client";

import { cn } from "@/lib/utils";
import { FileVideo, Presentation, FileText, Mic, Scissors, Sparkles } from "lucide-react";

const OUTPUTS = [
    { id: "video", label: "Video (.mp4)", icon: FileVideo },
    { id: "deck", label: "Gemini Deck", icon: Presentation },
    { id: "storyboard", label: "Storyboard (.pdf)", icon: FileText },
    { id: "script", label: "Full Script", icon: FileText },
    { id: "podcast", label: "Podcast (.mp3)", icon: Mic },
    { id: "shorts", label: "Short Clips", icon: Scissors },
];

interface OutputSelectionProps {
    value: string[];
    onChange: (value: string[]) => void;
    onGenerate: () => void;
    isGenerating: boolean;
}

export function OutputSelection({ value, onChange, onGenerate, isGenerating }: OutputSelectionProps) {
    const toggle = (id: string) => {
        if (value.includes(id)) {
            onChange(value.filter((i) => i !== id));
        } else {
            onChange([...value, id]);
        }
    };

    return (
        <div className="w-full max-w-5xl mx-auto mb-20">
            <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Export Formats</h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
                {OUTPUTS.map((output) => {
                    const Icon = output.icon;
                    const isSelected = value.includes(output.id);
                    return (
                        <button
                            key={output.id}
                            onClick={() => toggle(output.id)}
                            className={cn(
                                "flex flex-col items-center justify-center p-3 rounded-lg border transition-all cursor-pointer h-24",
                                isSelected
                                    ? "bg-primary/10 border-primary text-primary"
                                    : "bg-secondary/30 border-border text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                            )}
                        >
                            <Icon className="h-5 w-5 mb-2" />
                            <span className="text-xs font-medium text-center">{output.label}</span>
                        </button>
                    )
                })}
            </div>

            <div className="flex justify-center">
                <button
                    onClick={onGenerate}
                    disabled={isGenerating}
                    className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-primary font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary hover:bg-primary/90 shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:shadow-[0_0_50px_rgba(59,130,246,0.7)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <div className="absolute -inset-3 transition-all duration-1000 opacity-30 group-hover:opacity-100 group-hover:duration-200 animate-tilt rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 blur-lg"></div>
                    <span className="relative flex items-center gap-3">
                        <Sparkles className={cn("h-6 w-6", isGenerating ? "animate-spin" : "animate-pulse")} />
                        {isGenerating ? "Generating..." : "Generate Documentary Blueprint"}
                    </span>
                </button>
            </div>
        </div>
    );
}
