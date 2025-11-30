"use client";

import { cn } from "@/lib/utils";
import { Film, Clock, Zap, Mic, FileText, BookOpen, Presentation } from "lucide-react";

const MODES = [
    { id: "documentary", label: "Documentary", icon: Film, desc: "Long-form" },
    { id: "deep-dive", label: "Deep Dive", icon: Clock, desc: "5-10 min" },
    { id: "explainer", label: "Short Explainer", icon: Zap, desc: "1-3 min" },
    { id: "podcast", label: "Podcast", icon: Mic, desc: "Audio Essay" },
    { id: "script", label: "Script Only", icon: FileText, desc: "Text" },
    { id: "research", label: "Research Deck", icon: BookOpen, desc: "Citations" },
    { id: "slides", label: "Slide Presentation", icon: Presentation, desc: "Gemini Deck" },
];

interface ContentModeSelectorProps {
    value: string;
    onChange: (value: string) => void;
}

export function ContentModeSelector({ value, onChange }: ContentModeSelectorProps) {
    return (
        <div className="w-full max-w-5xl mx-auto mb-10">
            <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Content Mode</h2>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {MODES.map((mode) => {
                    const Icon = mode.icon;
                    const isSelected = value === mode.id;
                    return (
                        <button
                            key={mode.id}
                            onClick={() => onChange(mode.id)}
                            className={cn(
                                "flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200 min-w-[120px] flex-1 md:flex-none cursor-pointer",
                                isSelected
                                    ? "bg-primary/10 border-primary text-primary shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                                    : "bg-secondary/30 border-border text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                            )}
                        >
                            <Icon className={cn("h-6 w-6 mb-2", isSelected ? "text-primary" : "text-current")} />
                            <span className="text-sm font-semibold">{mode.label}</span>
                            <span className="text-xs opacity-70">{mode.desc}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
