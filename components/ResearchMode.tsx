"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Globe, GraduationCap, Newspaper, Scroll, Quote, Upload } from "lucide-react";

const RESEARCH_OPTIONS = [
    { id: "web", label: "Basic Web Search", icon: Globe },
    { id: "academic", label: "Deep Academic", icon: GraduationCap },
    { id: "news", label: "News & Geopolitics", icon: Newspaper },
    { id: "history", label: "Historical Mode", icon: Scroll },
];

interface ResearchModeProps {
    value: string;
    onChange: (value: string) => void;
}

export function ResearchMode({ value, onChange }: ResearchModeProps) {
    const [citations, setCitations] = useState(true);

    return (
        <div className="w-full max-w-5xl mx-auto mb-10 p-6 bg-secondary/20 border border-border rounded-xl">
            <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider flex items-center gap-2">
                Research Engine
                <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">AI Powered</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {RESEARCH_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const isSelected = value === option.id;
                    return (
                        <button
                            key={option.id}
                            onClick={() => onChange(option.id)}
                            className={cn(
                                "flex items-center gap-3 p-3 rounded-lg border transition-all text-left cursor-pointer",
                                isSelected
                                    ? "bg-primary/10 border-primary text-primary"
                                    : "bg-background/50 border-border text-muted-foreground hover:bg-background hover:text-foreground"
                            )}
                        >
                            <Icon className="h-5 w-5" />
                            <span className="text-sm font-medium">{option.label}</span>
                        </button>
                    )
                })}
            </div>

            <div className="flex flex-wrap gap-4 pt-4 border-t border-border">
                <button
                    onClick={() => setCitations(!citations)}
                    className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors border cursor-pointer",
                        citations
                            ? "bg-green-500/10 border-green-500/50 text-green-500"
                            : "bg-background border-border text-muted-foreground hover:text-foreground"
                    )}
                >
                    <Quote className="h-4 w-4" />
                    Citation Mode: {citations ? "ON" : "OFF"}
                </button>

                <button className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-background border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors cursor-pointer">
                    <Upload className="h-4 w-4" />
                    Upload Custom Sources
                </button>
            </div>
        </div>
    );
}
