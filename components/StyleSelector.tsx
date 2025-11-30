"use client";

import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

const STYLES = [
    { id: "bbc", label: "BBC Documentary", desc: "Neutral, Cinematic, Slow", color: "from-red-900 to-black" },
    { id: "dw", label: "DW Documentary", desc: "Investigative, Geopolitical", color: "from-blue-900 to-black" },
    { id: "vox", label: "Vox Explained", desc: "Fast, Animated, Modern", color: "from-yellow-600 to-black" },
    { id: "netflix", label: "Netflix Crime", desc: "Dark, Emotional, Dramatic", color: "from-red-700 to-black" },
    { id: "natgeo", label: "Nat Geo", desc: "Nature, Dramatic, Warm", color: "from-yellow-500 to-black" },
    { id: "aljazeera", label: "Al Jazeera", desc: "Reportage, Direct", color: "from-orange-700 to-black" },
    { id: "calm", label: "Calm Narration", desc: "Slow, Ambient, Relaxing", color: "from-teal-800 to-black" },
    { id: "fast", label: "YouTube Fast", desc: "Engaging, Quick Cuts", color: "from-purple-700 to-black" },
    { id: "tiktok", label: "TikTok Vertical", desc: "Vertical, Trendy", color: "from-pink-600 to-black" },
];

interface StyleSelectorProps {
    value: string;
    onChange: (value: string) => void;
}

export function StyleSelector({ value, onChange }: StyleSelectorProps) {
    return (
        <div className="w-full max-w-5xl mx-auto mb-10">
            <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Documentary Style</h2>
            <div className="relative">
                <div className="flex overflow-x-auto pb-4 gap-4 snap-x scrollbar-hide">
                    {STYLES.map((style) => {
                        const isSelected = value === style.id;
                        return (
                            <button
                                key={style.id}
                                onClick={() => onChange(style.id)}
                                className={cn(
                                    "relative flex-none w-48 h-32 rounded-xl overflow-hidden border-2 transition-all duration-300 snap-start group cursor-pointer",
                                    isSelected ? "border-primary scale-105 shadow-lg shadow-primary/20" : "border-transparent hover:border-border"
                                )}
                            >
                                <div className={cn("absolute inset-0 bg-gradient-to-br opacity-80 group-hover:opacity-100 transition-opacity", style.color)} />
                                <div className="absolute inset-0 p-4 flex flex-col justify-end bg-gradient-to-t from-black/90 to-transparent">
                                    <span className="font-bold text-white text-lg leading-tight">{style.label}</span>
                                    <span className="text-xs text-gray-300 mt-1">{style.desc}</span>
                                </div>
                                {isSelected && (
                                    <div className="absolute top-2 right-2 text-primary bg-black/50 rounded-full p-1">
                                        <CheckCircle2 className="h-4 w-4" />
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
