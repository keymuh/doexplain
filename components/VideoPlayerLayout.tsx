"use client";

import React, { useState, useEffect } from 'react';
import {
    Play,
    Volume2,
    Maximize,
    RotateCcw,
    ThumbsUp,
    Share2,
    Download,
    MoreHorizontal,
    Bot,
    Send,
    Sparkles
} from 'lucide-react';
import { Navbar } from './Navbar';
import { cn } from "@/lib/utils";
import { VideoPlayer } from "@/components/video/VideoPlayer";

interface VideoPlayerLayoutProps {
    videoUrl?: string; // Optional for now, using placeholder
    title?: string;
    author?: string;
    deck?: any;
    audioUrl?: string;
}

export function VideoPlayerLayout({
    videoUrl,
    title = "Premier League's Hidden Gems: Bargain Transfers That Changed Football Forever",
    author = "key muh",
    deck,
    audioUrl
}: VideoPlayerLayoutProps) {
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

    return (
        <div className="min-h-screen bg-[#0F1014] text-white font-sans selection:bg-blue-500/30 flex flex-col">
            <Navbar />

            <main className="flex-1 max-w-[1600px] mx-auto w-full p-6 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6">

                {/* Left Column: Video & Details */}
                <div className="space-y-6">

                    {/* Video Player Container */}
                    <div className="relative aspect-video bg-[#E0F2FE] rounded-xl overflow-hidden group shadow-2xl">
                        {deck ? (
                            <VideoPlayer deck={deck} audioUrl={blobUrl} />
                        ) : (
                            <>
                                {/* Centered Play Button (Placeholder) */}
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <div className="w-20 h-20 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                                    </div>
                                </div>

                                {/* Controls Overlay (Visual Only) */}
                                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                    <div className="flex items-center gap-4 text-white ml-16">
                                        <button className="p-2 hover:bg-white/20 rounded-full transition-colors"><Play className="w-5 h-5 fill-white" /></button>
                                        <button className="p-2 hover:bg-white/20 rounded-full transition-colors"><Volume2 className="w-5 h-5" /></button>
                                        <div className="text-xs font-medium">0:00 / 12:45</div>
                                    </div>
                                    <div className="flex items-center gap-2 text-white">
                                        <button className="p-2 hover:bg-white/20 rounded-full transition-colors"><Maximize className="w-5 h-5" /></button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Video Title & Tags */}
                    <div className="space-y-2">
                        <h1 className="text-2xl font-bold leading-tight">{title}</h1>
                        <div className="flex gap-2 text-sm text-blue-400">
                            <a href="#" className="hover:underline">#premier-league</a>
                            <a href="#" className="hover:underline">#football-transfers</a>
                            <a href="#" className="hover:underline">#bargain-players</a>
                        </div>
                    </div>

                    {/* Author & Actions Bar */}
                    <div className="flex items-center justify-between border-b border-gray-800 pb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">k</div>
                            <div>
                                <p className="font-bold text-sm">{author}</p>
                                <p className="text-xs text-gray-400">1 view • 5 days ago</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <ActionButton icon={RotateCcw} label="Restart" />
                            <ActionButton icon={ThumbsUp} label="0" />
                            <ActionButton icon={Share2} label="Share" />
                            <ActionButton icon={Download} label="Download" />
                            <button className="p-2 hover:bg-white/10 rounded-full transition-colors"><MoreHorizontal className="w-5 h-5" /></button>
                        </div>
                    </div>

                    {/* Recommended Section */}
                    <div className="space-y-4 pt-2">
                        <h3 className="text-blue-400 font-bold text-sm uppercase tracking-wider">Recommended Explainers</h3>
                        <div className="flex gap-4 group cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors">
                            <div className="w-40 aspect-video bg-emerald-500/20 rounded-lg border border-emerald-500/30" />
                            <div className="space-y-1">
                                <h4 className="font-bold text-sm line-clamp-2 group-hover:text-blue-400 transition-colors">From Bench to Glory: The Rise of Super Subs</h4>
                                <p className="text-xs text-gray-400">{author}</p>
                                <p className="text-xs text-gray-500">2 months ago • 3 views</p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Right Column: AI Chat Interface */}
                <div className="bg-[#18191D] border border-gray-800 rounded-xl flex flex-col overflow-hidden h-[calc(100vh-140px)] sticky top-24">
                    {/* Chat Header */}
                    <div className="p-4 border-b border-gray-800 flex items-center gap-3 bg-[#202126]">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-blue-400" />
                        </div>
                        <div>
                            <h3 className="font-bold text-sm">AI Copilot</h3>
                            <p className="text-xs text-gray-400">Ask questions about the video</p>
                        </div>
                    </div>

                    {/* Chat Messages (Placeholder) */}
                    <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                        <ChatMessage role="ai" content="Hi! I've analyzed this video. Feel free to ask me anything about the transfers mentioned!" />
                        <ChatMessage role="user" content="Who was the biggest bargain?" />
                        <ChatMessage role="ai" content="Based on the video, the biggest bargain was arguably Jamie Vardy to Leicester City for £1m. His impact was immense!" />
                    </div>

                    {/* Chat Input */}
                    <div className="p-4 border-t border-gray-800 bg-[#202126]">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Ask a question..."
                                className="w-full bg-[#18191D] border border-gray-700 rounded-lg pl-4 pr-10 py-3 text-sm text-white focus:ring-1 focus:ring-blue-500 outline-none"
                            />
                            <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-blue-600 hover:bg-blue-500 rounded-md text-white transition-colors">
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
}

// Sub-components

function ActionButton({ icon: Icon, label }: any) {
    return (
        <button className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-white/10 text-sm font-medium transition-colors">
            <Icon className="w-4 h-4" />
            <span>{label}</span>
        </button>
    );
}

function ChatMessage({ role, content }: any) {
    return (
        <div className={cn("flex gap-3", role === "user" && "flex-row-reverse")}>
            <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                role === "ai" ? "bg-blue-600" : "bg-gray-600"
            )}>
                {role === "ai" ? <Bot className="w-4 h-4 text-white" /> : <div className="text-xs font-bold text-white">U</div>}
            </div>
            <div className={cn(
                "p-3 rounded-lg text-sm max-w-[80%]",
                role === "ai" ? "bg-[#2A2B32] text-gray-200" : "bg-blue-600 text-white"
            )}>
                {content}
            </div>
        </div>
    )
}
