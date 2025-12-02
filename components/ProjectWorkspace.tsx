"use client";

import { useState, useEffect } from "react";
import { VideoPlayer } from "@/components/video/VideoPlayer";
import { cn } from "@/lib/utils";
import { ThumbsUp, MessageCircle, Share2, Download, RotateCcw, MoreHorizontal, Heart } from "lucide-react";
import { toast } from "sonner";

interface ProjectWorkspaceProps {
    deck: any;
    script: string;
    research: any;
    topic: string;
    audioUrl?: string;
}

export function ProjectWorkspace({ deck, script, research, topic, audioUrl }: ProjectWorkspaceProps) {
    const [liked, setLiked] = useState(false);
    const [blobUrl, setBlobUrl] = useState<string | undefined>(undefined);

    // Convert base64 audio to Blob URL for better performance/reliability
    useEffect(() => {
        if (audioUrl && audioUrl.startsWith('data:audio')) {
            fetch(audioUrl)
                .then(res => res.blob())
                .then(blob => {
                    const url = URL.createObjectURL(blob);
                    setBlobUrl(url);
                })
                .catch(err => console.error("Error converting audio to blob:", err));
        } else {
            setBlobUrl(audioUrl);
        }

        return () => {
            if (blobUrl && blobUrl.startsWith('blob:')) {
                URL.revokeObjectURL(blobUrl);
            }
        };
    }, [audioUrl]);

    const handleDownload = () => {
        const projectData = {
            topic,
            deck,
            script,
            research,
            audioUrl,
            exportedAt: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(projectData, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${topic.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_explainer.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        toast.success("Project saved as JSON!");
    };

    return (
        <div className="w-full max-w-7xl mx-auto mt-12 animate-in fade-in slide-in-from-bottom-10 duration-700">
            <div className="flex flex-col lg:flex-row gap-8">

                {/* Main Content Column */}
                <div className="lg:w-2/3 flex flex-col gap-6">
                    {/* Video Player Container */}
                    <div className="bg-black rounded-xl overflow-hidden shadow-2xl aspect-video relative group">
                        <VideoPlayer deck={deck} audioUrl={blobUrl} />
                    </div>

                    {/* Video Info & Actions */}
                    <div className="space-y-4">
                        <h1 className="text-2xl font-bold leading-tight">{topic}</h1>

                        <div className="flex items-center justify-between flex-wrap gap-4">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                                        D
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold">DoExplainer AI</p>
                                        <p className="text-xs text-muted-foreground">1.2M subscribers</p>
                                    </div>
                                </div>
                                <button className="bg-foreground text-background px-4 py-2 rounded-full text-sm font-bold hover:bg-foreground/90 transition-colors">
                                    Subscribe
                                </button>
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="flex items-center bg-secondary rounded-full overflow-hidden">
                                    <button
                                        onClick={() => setLiked(!liked)}
                                        className={cn("px-4 py-2 flex items-center gap-2 text-sm font-medium hover:bg-secondary/80 transition-colors border-r border-border", liked && "text-primary")}
                                    >
                                        <ThumbsUp className={cn("h-4 w-4", liked && "fill-current")} />
                                        {liked ? "1.2K" : "1.1K"}
                                    </button>
                                    <button className="px-4 py-2 flex items-center gap-2 text-sm font-medium hover:bg-secondary/80 transition-colors">
                                        <Heart className="h-4 w-4" />
                                    </button>
                                </div>

                                <button className="px-4 py-2 bg-secondary rounded-full flex items-center gap-2 text-sm font-medium hover:bg-secondary/80 transition-colors">
                                    <Share2 className="h-4 w-4" />
                                    Share
                                </button>

                                <button
                                    onClick={handleDownload}
                                    className="px-4 py-2 bg-secondary rounded-full flex items-center gap-2 text-sm font-medium hover:bg-secondary/80 transition-colors"
                                    title="Save project data (JSON)"
                                >
                                    <Download className="h-4 w-4" />
                                    Save Project
                                </button>

                                <button className="p-2 bg-secondary rounded-full hover:bg-secondary/80 transition-colors">
                                    <MoreHorizontal className="h-4 w-4" />
                                </button>
                            </div>
                        </div>

                        {/* Description Box */}
                        <div className="bg-secondary/30 rounded-xl p-4 text-sm space-y-2">
                            <p className="font-bold">Generated just now • AI Explainer</p>
                            <p className="text-muted-foreground">
                                Here is a comprehensive breakdown of {topic}, covering key facts, historical context, and modern implications. Generated by DoExplainer using the EduGuide engine.
                            </p>
                            <div className="pt-2 flex gap-2">
                                <span className="text-primary font-medium cursor-pointer">#education</span>
                                <span className="text-primary font-medium cursor-pointer">#ai</span>
                                <span className="text-primary font-medium cursor-pointer">#learning</span>
                            </div>
                        </div>

                        {/* Comments Section Mockup */}
                        <div className="pt-6">
                            <h3 className="font-bold text-lg mb-4">Comments</h3>
                            <div className="space-y-6">
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">U</div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-semibold">User123 <span className="text-xs text-muted-foreground font-normal ml-2">2 mins ago</span></p>
                                        <p className="text-sm">This explained it perfectly! Thanks AI.</p>
                                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                                            <button className="flex items-center gap-1 hover:text-foreground"><ThumbsUp className="h-3 w-3" /> 12</button>
                                            <button className="hover:text-foreground">Reply</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold">S</div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-semibold">Student_Pro <span className="text-xs text-muted-foreground font-normal ml-2">5 mins ago</span></p>
                                        <p className="text-sm">Can you make a longer version with more details on the history?</p>
                                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                                            <button className="flex items-center gap-1 hover:text-foreground"><ThumbsUp className="h-3 w-3" /> 5</button>
                                            <button className="hover:text-foreground">Reply</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar: Recommendations */}
                <div className="lg:w-1/3 space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg">Up Next</h3>
                        <div className="flex gap-2">
                            <button className="text-xs font-medium px-3 py-1 bg-secondary rounded-full">All</button>
                            <button className="text-xs font-medium px-3 py-1 hover:bg-secondary rounded-full transition-colors">Related</button>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex gap-2 group cursor-pointer">
                                <div className="w-40 aspect-video bg-secondary rounded-lg overflow-hidden relative">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                                    <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[10px] px-1 rounded">
                                        {5 + i}:00
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold text-sm line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                                        Understanding Complex Topic #{i}: A Deep Dive
                                    </h4>
                                    <p className="text-xs text-muted-foreground mt-1">DoExplainer AI</p>
                                    <p className="text-xs text-muted-foreground">10K views • 2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
