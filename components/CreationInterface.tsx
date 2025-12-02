"use client";

import { useState } from "react";
import { Search, ChevronDown, ChevronUp, Settings2, Sparkles, Video, Mic } from "lucide-react";
import { cn } from "@/lib/utils";

interface CreationInterfaceProps {
    onGenerate: (data: any) => void;
    isGenerating: boolean;
    progress?: number;
    status?: string;
    initialTopic?: string;
}

export function CreationInterface({ onGenerate, isGenerating, progress = 0, status = "", initialTopic = "" }: CreationInterfaceProps) {
    // ... existing state ...
    const [topic, setTopic] = useState(initialTopic);
    const [type, setType] = useState<"video" | "podcast">("video");
    const [length, setLength] = useState<"short" | "medium" | "long">("medium");
    const [showAdvanced, setShowAdvanced] = useState(false);

    // Advanced Settings
    const [style, setStyle] = useState("Professional");
    const [customStyle, setCustomStyle] = useState("");
    const [theme, setTheme] = useState("Clean");
    const [aspectRatio, setAspectRatio] = useState("16:9");
    const [brandColor, setBrandColor] = useState("");
    const [font, setFont] = useState("Inter");
    const [voiceGender, setVoiceGender] = useState("male");
    const [voiceTone, setVoiceTone] = useState("Standard");
    const [webSearch, setWebSearch] = useState(false);
    const [useImages, setUseImages] = useState(true);

    const handleCreate = () => {
        if (!topic) return;
        onGenerate({
            topic,
            type,
            length,
            style: customStyle || style,
            theme,
            aspectRatio,
            brandColor,
            font,
            voiceGender,
            voiceTone,
            webSearch,
            useImages
        });
    };

    return (
        <div className="w-full max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Main Input */}
            <div className="space-y-4">
                <label htmlFor="topic" className="sr-only">What do you want to learn about?</label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                        <Search className="h-6 w-6 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    </div>
                    <input
                        type="text"
                        id="topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        disabled={isGenerating}
                        className="block w-full pl-16 pr-4 py-6 bg-secondary/50 border border-border rounded-xl text-lg md:text-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-lg hover:bg-secondary/80 disabled:opacity-50 disabled:cursor-not-allowed"
                        placeholder="What do you want to learn about?"
                    />
                </div>
            </div>

            {/* Primary Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Type Selector */}
                <div className="bg-card border border-border rounded-xl p-1 flex items-center">
                    <button
                        onClick={() => setType("video")}
                        disabled={isGenerating}
                        className={cn(
                            "flex-1 py-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all disabled:opacity-50",
                            type === "video" ? "bg-primary text-primary-foreground shadow-sm" : "hover:bg-secondary text-muted-foreground"
                        )}
                    >
                        <Video className="h-4 w-4" />
                        Video
                    </button>
                    <button
                        onClick={() => setType("podcast")}
                        disabled={isGenerating}
                        className={cn(
                            "flex-1 py-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all disabled:opacity-50",
                            type === "podcast" ? "bg-primary text-primary-foreground shadow-sm" : "hover:bg-secondary text-muted-foreground"
                        )}
                    >
                        <Mic className="h-4 w-4" />
                        Podcast
                    </button>
                </div>

                {/* Length Selector */}
                <div className="bg-card border border-border rounded-xl p-1 flex items-center">
                    {[
                        { id: "short", label: "Short & Simple", sub: "1-5 min" },
                        { id: "medium", label: "Medium", sub: "5-10 min" },
                        { id: "long", label: "Deep Dive", sub: "15+ min" }
                    ].map((l) => (
                        <button
                            key={l.id}
                            onClick={() => setLength(l.id as any)}
                            disabled={isGenerating}
                            className={cn(
                                "flex-1 py-3 rounded-lg text-sm font-medium flex flex-col items-center justify-center transition-all disabled:opacity-50",
                                length === l.id ? "bg-secondary text-foreground shadow-sm border border-border" : "text-muted-foreground hover:bg-secondary/50"
                            )}
                        >
                            <span className="font-semibold">{l.label}</span>
                            <span className="text-[10px] opacity-70">{l.sub}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Advanced Settings Toggle */}
            <div className="border border-border rounded-xl overflow-hidden bg-card">
                <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    disabled={isGenerating}
                    className="w-full px-6 py-4 flex items-center justify-between text-sm font-medium hover:bg-secondary/50 transition-colors disabled:opacity-50"
                >
                    <span className="flex items-center gap-2">
                        <Settings2 className="h-4 w-4" />
                        Advanced Settings
                    </span>
                    {showAdvanced ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>

                {showAdvanced && (
                    <div className="p-6 border-t border-border space-y-6 bg-secondary/10">
                        {/* Style & Tone */}
                        <div className="space-y-3">
                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Style & Tone</label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <select
                                    value={style}
                                    onChange={(e) => setStyle(e.target.value)}
                                    disabled={isGenerating}
                                    className="w-full p-3 rounded-lg bg-background border border-border text-sm focus:ring-2 focus:ring-primary outline-none disabled:opacity-50"
                                >
                                    {["Professional", "Teacher", "Quick Guide", "Deep Dive", "Storyteller", "Comedy", "Sarcastic Pro"].map(s => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                                <input
                                    type="text"
                                    placeholder="Custom style prompt..."
                                    value={customStyle}
                                    onChange={(e) => setCustomStyle(e.target.value)}
                                    disabled={isGenerating}
                                    className="w-full p-3 rounded-lg bg-background border border-border text-sm focus:ring-2 focus:ring-primary outline-none disabled:opacity-50"
                                />
                            </div>
                        </div>

                        {/* Visuals & Branding */}
                        <div className="space-y-3">
                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Visuals & Branding</label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <select
                                    value={theme}
                                    onChange={(e) => setTheme(e.target.value)}
                                    disabled={isGenerating}
                                    className="w-full p-3 rounded-lg bg-background border border-border text-sm focus:ring-2 focus:ring-primary outline-none disabled:opacity-50"
                                >
                                    {["Clean", "Dark Pro", "Vibrant", "Minimal", "Corporate"].map(t => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>
                                <select
                                    value={aspectRatio}
                                    onChange={(e) => setAspectRatio(e.target.value)}
                                    disabled={isGenerating}
                                    className="w-full p-3 rounded-lg bg-background border border-border text-sm focus:ring-2 focus:ring-primary outline-none disabled:opacity-50"
                                >
                                    <option value="16:9">16:9 (Landscape)</option>
                                    <option value="9:16">9:16 (Portrait)</option>
                                </select>
                                <input
                                    type="text"
                                    placeholder="Brand Color (Hex)"
                                    value={brandColor}
                                    onChange={(e) => setBrandColor(e.target.value)}
                                    disabled={isGenerating}
                                    className="w-full p-3 rounded-lg bg-background border border-border text-sm focus:ring-2 focus:ring-primary outline-none disabled:opacity-50"
                                />
                                <select
                                    value={font}
                                    onChange={(e) => setFont(e.target.value)}
                                    disabled={isGenerating}
                                    className="w-full p-3 rounded-lg bg-background border border-border text-sm focus:ring-2 focus:ring-primary outline-none disabled:opacity-50"
                                >
                                    {["Inter", "Roboto", "Playfair Display", "Montserrat"].map(f => (
                                        <option key={f} value={f}>{f}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Voice Settings */}
                        <div className="space-y-3">
                            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Voice Settings (Gemini TTS)</label>
                            <div className="grid grid-cols-2 gap-4">
                                <select
                                    value={voiceGender}
                                    onChange={(e) => setVoiceGender(e.target.value)}
                                    disabled={isGenerating}
                                    className="w-full p-3 rounded-lg bg-background border border-border text-sm focus:ring-2 focus:ring-primary outline-none disabled:opacity-50"
                                >
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                </select>
                                <select
                                    value={voiceTone}
                                    onChange={(e) => setVoiceTone(e.target.value)}
                                    disabled={isGenerating}
                                    className="w-full p-3 rounded-lg bg-background border border-border text-sm focus:ring-2 focus:ring-primary outline-none disabled:opacity-50"
                                >
                                    {["Standard", "Calm", "Energetic", "Deep/Documentary", "News Anchor"].map(t => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Toggles */}
                        <div className="flex items-center gap-8 pt-2">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={webSearch}
                                    onChange={(e) => setWebSearch(e.target.checked)}
                                    disabled={isGenerating}
                                    className="w-5 h-5 rounded border-border bg-background text-primary focus:ring-primary disabled:opacity-50"
                                />
                                <span className="text-sm font-medium">Real Time Web Search</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={useImages}
                                    onChange={(e) => setUseImages(e.target.checked)}
                                    disabled={isGenerating}
                                    className="w-5 h-5 rounded border-border bg-background text-primary focus:ring-primary disabled:opacity-50"
                                />
                                <span className="text-sm font-medium">Use Images</span>
                            </label>
                        </div>
                    </div>
                )}
            </div>

            {/* Create Button & Progress */}
            <div className="space-y-4">
                <button
                    onClick={handleCreate}
                    disabled={!topic || isGenerating}
                    className={cn(
                        "w-full py-6 rounded-xl font-bold text-lg shadow-lg transition-all transform active:scale-[0.99]",
                        !topic || isGenerating
                            ? "bg-secondary text-muted-foreground cursor-not-allowed"
                            : "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-primary/25"
                    )}
                >
                    {isGenerating ? (
                        <span className="flex items-center justify-center gap-2">
                            <Sparkles className="h-5 w-5 animate-spin" />
                            Creating...
                        </span>
                    ) : (
                        "Create Explainer"
                    )}
                </button>

                {isGenerating && (
                    <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2">
                        <div className="flex justify-between text-sm text-muted-foreground">
                            <span>{status}</span>
                            <span>{progress}%</span>
                        </div>
                        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                            <div
                                className="h-full bg-primary transition-all duration-500 ease-out"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
}
