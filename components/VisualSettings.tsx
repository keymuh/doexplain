"use client";

import { cn } from "@/lib/utils";
import { Monitor, Smartphone, Square, Palette, Image as ImageIcon, Video } from "lucide-react";

interface VisualSettingsProps {
    value: {
        aspectRatio: string;
        theme: string;
        aiImages: boolean;
        bRoll: boolean;
    };
    onChange: (value: any) => void;
}

export function VisualSettings({ value, onChange }: VisualSettingsProps) {
    const update = (key: string, val: any) => {
        onChange({ ...value, [key]: val });
    };

    return (
        <div className="w-full max-w-5xl mx-auto mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-secondary/20 border border-border rounded-xl">
                <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Visual Format</h2>

                <div className="space-y-4">
                    <div>
                        <label className="text-xs text-muted-foreground mb-2 block">Aspect Ratio</label>
                        <div className="flex gap-2">
                            {[
                                { id: "16:9", icon: Monitor, label: "Landscape" },
                                { id: "9:16", icon: Smartphone, label: "Vertical" },
                                { id: "1:1", icon: Square, label: "Square" }
                            ].map((ratio) => {
                                const Icon = ratio.icon;
                                return (
                                    <button
                                        key={ratio.id}
                                        onClick={() => update("aspectRatio", ratio.id)}
                                        className={cn(
                                            "flex-1 flex flex-col items-center justify-center p-3 rounded-lg border transition-all cursor-pointer",
                                            value.aspectRatio === ratio.id
                                                ? "bg-primary/10 border-primary text-primary"
                                                : "bg-background/50 border-border text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        <Icon className="h-5 w-5 mb-1" />
                                        <span className="text-xs font-medium">{ratio.id}</span>
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    <div>
                        <label className="text-xs text-muted-foreground mb-2 block">Color Grading</label>
                        <div className="flex gap-2">
                            {[
                                { id: "clean", label: "Clean" },
                                { id: "dark", label: "Dark Pro" },
                                { id: "cinematic", label: "Cinematic" }
                            ].map((t) => (
                                <button
                                    key={t.id}
                                    onClick={() => update("theme", t.id)}
                                    className={cn(
                                        "flex-1 py-2 px-3 rounded-lg border text-sm font-medium transition-all cursor-pointer",
                                        value.theme === t.id
                                            ? "bg-primary/10 border-primary text-primary"
                                            : "bg-background/50 border-border text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    {t.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6 bg-secondary/20 border border-border rounded-xl">
                <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Asset Generation</h2>

                <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-md bg-purple-500/10 text-purple-500">
                                <ImageIcon className="h-5 w-5" />
                            </div>
                            <div>
                                <div className="font-medium text-sm">AI Image Generation</div>
                                <div className="text-xs text-muted-foreground">Generate custom visuals for scenes</div>
                            </div>
                        </div>
                        <button
                            onClick={() => update("aiImages", !value.aiImages)}
                            className={cn(
                                "w-12 h-6 rounded-full transition-colors relative cursor-pointer",
                                value.aiImages ? "bg-primary" : "bg-secondary"
                            )}
                        >
                            <div className={cn(
                                "absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform",
                                value.aiImages ? "translate-x-6" : "translate-x-0"
                            )} />
                        </button>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border">
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-md bg-blue-500/10 text-blue-500">
                                <Video className="h-5 w-5" />
                            </div>
                            <div>
                                <div className="font-medium text-sm">Auto B-Roll</div>
                                <div className="text-xs text-muted-foreground">Pull stock footage automatically</div>
                            </div>
                        </div>
                        <button
                            onClick={() => update("bRoll", !value.bRoll)}
                            className={cn(
                                "w-12 h-6 rounded-full transition-colors relative cursor-pointer",
                                value.bRoll ? "bg-primary" : "bg-secondary"
                            )}
                        >
                            <div className={cn(
                                "absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform",
                                value.bRoll ? "translate-x-6" : "translate-x-0"
                            )} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
