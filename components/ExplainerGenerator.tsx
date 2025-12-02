"use client";

import React, { useState } from 'react';
import {
    Video,
    Mic,
    Sparkles,
    ChevronDown,
    ChevronUp,
    Clock,
    Monitor,
    Smartphone,
    Search,
    Image as ImageIcon,
    Check
} from 'lucide-react';
import { cn } from "@/lib/utils";

interface ExplainerGeneratorProps {
    onGenerate: (data: any) => void;
    isGenerating: boolean;
    progress?: number;
    status?: string;
    initialTopic?: string;
}

export function ExplainerGenerator({
    onGenerate,
    isGenerating,
    progress = 0,
    status = "",
    initialTopic = ""
}: ExplainerGeneratorProps) {

    const [topic, setTopic] = useState(initialTopic || "What is Imagine Explainers?");
    const [type, setType] = useState<"video" | "podcast">("video");
    const [length, setLength] = useState<"short" | "medium" | "long">("medium");
    const [showAdvanced, setShowAdvanced] = useState(false);

    // Advanced Settings
    const [style, setStyle] = useState("");
    const [theme, setTheme] = useState("Clean");
    const [aspectRatio, setAspectRatio] = useState("16:9");
    const [webSearch, setWebSearch] = useState(true);
    const [useImages, setUseImages] = useState(false);

    // Colors
    const [bgColor, setBgColor] = useState("#ffffff");
    const [textColor, setTextColor] = useState("#000000");

    const handleCreate = () => {
        onGenerate({
            topic,
            type,
            length,
            style: style || "Professional",
            theme,
            aspectRatio,
            webSearch,
            useImages,
            colors: { background: bgColor, text: textColor }
        });
    };

    const themes = [
        { id: "Khan Academy", colors: ["#000000", "#ffffff"] },
        { id: "Clean", colors: ["#ffffff", "#000000"] },
        { id: "Dark Pro", colors: ["#1a1a1a", "#ffffff"] },
        { id: "Vibrant", colors: ["#FF5733", "#ffffff"] },
        { id: "Nature", colors: ["#4CAF50", "#ffffff"] },
        { id: "Sunset", colors: ["#FFC107", "#000000"] },
    ];

    return (
        <div className="w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Main Card */}
            <div className="bg-[#18191D] border border-gray-800 rounded-xl shadow-2xl p-6 space-y-8">

                {/* Top Section: Query */}
                <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Topic</label>
                    <div className="relative">
                        <input
                            type="text"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            className="w-full bg-[#202126] border border-gray-800 rounded-lg p-4 text-white text-lg focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
                            placeholder="What do you want to explain?"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 bg-green-500/10 px-2 py-1 rounded text-xs font-medium text-green-400 border border-green-500/20">
                            <Sparkles className="w-3 h-3" />
                            <span>AI Ready</span>
                        </div>
                    </div>
                </div>

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Left Column */}
                    <div className="space-y-6">

                        {/* Explainer Type */}
                        <div className="space-y-3">
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Explainer Type</label>
                            <div className="flex bg-[#202126] p-1 rounded-lg border border-gray-800">
                                <button
                                    onClick={() => setType("video")}
                                    className={cn(
                                        "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-medium transition-all",
                                        type === "video"
                                            ? "bg-[#2A2B32] text-white shadow-sm border border-gray-700"
                                            : "text-gray-500 hover:text-gray-300"
                                    )}
                                >
                                    <Video className="w-4 h-4" />
                                    Video
                                </button>
                                <button
                                    onClick={() => setType("podcast")}
                                    className={cn(
                                        "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-medium transition-all",
                                        type === "podcast"
                                            ? "bg-[#2A2B32] text-white shadow-sm border border-gray-700"
                                            : "text-gray-500 hover:text-gray-300"
                                    )}
                                >
                                    <Mic className="w-4 h-4" />
                                    Podcast
                                </button>
                            </div>
                        </div>

                        {/* Explainer Length */}
                        <div className="space-y-3">
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Explainer Length</label>
                            <div className="grid grid-cols-3 gap-3">
                                {[
                                    { id: "short", label: "Short", sub: "< 2 mins" },
                                    { id: "medium", label: "Medium", sub: "2-10 mins" },
                                    { id: "long", label: "Long", sub: "10-30 mins" }
                                ].map((l) => (
                                    <button
                                        key={l.id}
                                        onClick={() => setLength(l.id as any)}
                                        className={cn(
                                            "flex flex-col items-center justify-center p-3 rounded-lg border transition-all text-center",
                                            length === l.id
                                                ? "bg-blue-500/10 border-blue-500 text-blue-400"
                                                : "bg-[#202126] border-gray-800 text-gray-500 hover:border-gray-700 hover:text-gray-300"
                                        )}
                                    >
                                        <span className="text-sm font-medium">{l.label}</span>
                                        <span className="text-[10px] opacity-70">{l.sub}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Right Column: Advanced Settings */}
                    <div className="space-y-6">
                        <div className="border border-gray-800 rounded-xl overflow-hidden bg-[#202126]/50">
                            <button
                                onClick={() => setShowAdvanced(!showAdvanced)}
                                className="w-full px-4 py-3 flex items-center justify-between text-sm font-medium text-gray-300 hover:bg-[#202126] transition-colors"
                            >
                                <span>Advanced Settings</span>
                                {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>

                            {showAdvanced && (
                                <div className="p-4 space-y-6 border-t border-gray-800 bg-[#18191D]">

                                    {/* Style Input */}
                                    <div className="space-y-2">
                                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Video Style</label>
                                        <div className="relative">
                                            <textarea
                                                value={style}
                                                onChange={(e) => setStyle(e.target.value)}
                                                placeholder="Enter your style (e.g. 'Cinematic documentary with dramatic pacing')..."
                                                className="w-full bg-[#202126] border border-gray-800 rounded-lg p-3 text-sm text-white placeholder:text-gray-600 focus:ring-1 focus:ring-blue-500 outline-none resize-none h-24"
                                            />
                                            <div className="absolute bottom-2 right-2">
                                                <select
                                                    className="bg-[#2A2B32] text-xs text-gray-300 border border-gray-700 rounded px-2 py-1 outline-none cursor-pointer hover:bg-[#32333A]"
                                                    onChange={(e) => setStyle(e.target.value)}
                                                >
                                                    <option value="">Select a style</option>
                                                    <option value="Professional">Professional</option>
                                                    <option value="Casual">Casual</option>
                                                    <option value="Documentary">Documentary</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Colors */}
                                    <div className="space-y-3">
                                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Colors (Optional)</label>
                                        <div className="flex flex-wrap gap-2">
                                            {themes.map((t) => (
                                                <button
                                                    key={t.id}
                                                    onClick={() => setTheme(t.id)}
                                                    className={cn(
                                                        "w-8 h-8 rounded-md border-2 transition-all flex items-center justify-center",
                                                        theme === t.id ? "border-white scale-110" : "border-transparent opacity-70 hover:opacity-100"
                                                    )}
                                                    style={{ backgroundColor: t.colors[0] }}
                                                    title={t.id}
                                                >
                                                    {theme === t.id && <Check className={cn("w-3 h-3", t.id === "Clean" ? "text-black" : "text-white")} />}
                                                </button>
                                            ))}
                                        </div>

                                        <div className="flex gap-4 pt-2">
                                            <div className="flex-1 space-y-1">
                                                <label className="text-[10px] text-gray-500 uppercase">Background</label>
                                                <div className="flex items-center gap-2 bg-[#202126] border border-gray-800 rounded p-1.5">
                                                    <div className="w-4 h-4 rounded bg-white border border-gray-600" style={{ backgroundColor: bgColor }} />
                                                    <input
                                                        type="text"
                                                        value={bgColor}
                                                        onChange={(e) => setBgColor(e.target.value)}
                                                        className="bg-transparent text-xs text-gray-300 w-full outline-none font-mono"
                                                    />
                                                </div>
                                            </div>
                                            <div className="flex-1 space-y-1">
                                                <label className="text-[10px] text-gray-500 uppercase">Text</label>
                                                <div className="flex items-center gap-2 bg-[#202126] border border-gray-800 rounded p-1.5">
                                                    <div className="w-4 h-4 rounded bg-black border border-gray-600" style={{ backgroundColor: textColor }} />
                                                    <input
                                                        type="text"
                                                        value={textColor}
                                                        onChange={(e) => setTextColor(e.target.value)}
                                                        className="bg-transparent text-xs text-gray-300 w-full outline-none font-mono"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Ratio */}
                                    <div className="space-y-3">
                                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Video Ratio</label>
                                        <div className="grid grid-cols-2 gap-4">
                                            <button
                                                onClick={() => setAspectRatio("16:9")}
                                                className={cn(
                                                    "flex items-center gap-3 p-3 rounded-lg border transition-all",
                                                    aspectRatio === "16:9"
                                                        ? "bg-blue-500/10 border-blue-500 text-blue-400"
                                                        : "bg-[#202126] border-gray-800 text-gray-500 hover:border-gray-700"
                                                )}
                                            >
                                                <Monitor className="w-5 h-5" />
                                                <span className="text-sm font-medium">16:9</span>
                                            </button>
                                            <button
                                                onClick={() => setAspectRatio("9:16")}
                                                className={cn(
                                                    "flex items-center gap-3 p-3 rounded-lg border transition-all",
                                                    aspectRatio === "9:16"
                                                        ? "bg-blue-500/10 border-blue-500 text-blue-400"
                                                        : "bg-[#202126] border-gray-800 text-gray-500 hover:border-gray-700"
                                                )}
                                            >
                                                <Smartphone className="w-5 h-5" />
                                                <span className="text-sm font-medium">9:16</span>
                                            </button>
                                        </div>
                                    </div>

                                </div>
                            )}
                        </div>
                    </div>

                </div>

                {/* Footer Actions */}
                <div className="pt-6 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-6">

                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setWebSearch(!webSearch)}
                            className="flex items-center gap-3 group cursor-pointer"
                        >
                            <div className={cn(
                                "w-10 h-6 rounded-full relative transition-colors",
                                webSearch ? "bg-white" : "bg-gray-700"
                            )}>
                                <div className={cn(
                                    "absolute top-1 w-4 h-4 rounded-full transition-all",
                                    webSearch ? "left-5 bg-black" : "left-1 bg-gray-400"
                                )} />
                            </div>
                            <span className={cn("text-sm font-medium transition-colors", webSearch ? "text-white" : "text-gray-500")}>
                                Real Time Web Search
                            </span>
                        </button>

                        <button
                            onClick={() => setUseImages(!useImages)}
                            className="flex items-center gap-3 group cursor-pointer"
                        >
                            <div className={cn(
                                "w-10 h-6 rounded-full relative transition-colors",
                                useImages ? "bg-white" : "bg-gray-700"
                            )}>
                                <div className={cn(
                                    "absolute top-1 w-4 h-4 rounded-full transition-all",
                                    useImages ? "left-5 bg-black" : "left-1 bg-gray-400"
                                )} />
                            </div>
                            <span className={cn("text-sm font-medium transition-colors", useImages ? "text-white" : "text-gray-500")}>
                                Use Images
                            </span>
                        </button>
                    </div>

                    <button
                        onClick={handleCreate}
                        disabled={isGenerating || !topic}
                        className={cn(
                            "px-8 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold shadow-lg shadow-blue-900/20 flex items-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
                            isGenerating && "animate-pulse"
                        )}
                    >
                        {isGenerating ? (
                            <>
                                <Sparkles className="w-5 h-5 animate-spin" />
                                <span>Creating...</span>
                            </>
                        ) : (
                            <>
                                <span>Create</span>
                                <Sparkles className="w-5 h-5 fill-white/20" />
                            </>
                        )}
                    </button>

                </div>

                {/* Progress Bar (if generating) */}
                {isGenerating && (
                    <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2">
                        <div className="flex justify-between text-xs text-gray-400">
                            <span>{status}</span>
                            <span>{progress}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-500 transition-all duration-500 ease-out"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
