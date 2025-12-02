"use client";

import React, { useState } from 'react';
import {
    Search,
    Globe,
    Sparkles,
    History,
    Zap,
    BookOpen,
    Atom,
    Waves,
    Mic,
    FileText,
    ChevronDown,
    Moon,
    Sun
} from 'lucide-react';
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface LandingPageProps {
    onStartCreate: (topic?: string) => void;
}

export function LandingPage({ onStartCreate }: LandingPageProps) {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);
    const [topic, setTopic] = useState("");

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (topic.trim()) {
            onStartCreate(topic);
        }
    };

    return (
        <div className="min-h-screen bg-[#0F1014] text-white font-sans selection:bg-blue-500/30 flex flex-col overflow-hidden relative">

            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Navigation */}
            <nav className="flex items-center justify-between px-6 py-4 relative z-50">
                <div className="flex items-center gap-8">
                    {/* Logo */}
                    <div className="flex items-center gap-2 cursor-pointer group">
                        <img
                            src={theme === "dark" ? "/logo-white.png" : "/logo-blue.png"}
                            alt="DoExplain Logo"
                            className="h-8 w-auto object-contain"
                        />
                    </div>

                    {/* Discover Link */}
                    <div className="hidden md:flex items-center gap-2 text-gray-400 hover:text-white transition-colors cursor-pointer">
                        <Search className="w-4 h-4" />
                        <span className="text-sm font-medium">Discover</span>
                    </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-4">
                    <button className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 transition-colors text-xs font-medium text-gray-300">
                        <Globe className="w-3 h-3" />
                        <span>US EN</span>
                        <ChevronDown className="w-3 h-3 opacity-50" />
                    </button>

                    <button
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    >
                        {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>

                    <button className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                        <History className="w-5 h-5" />
                    </button>

                    <div className="h-6 w-px bg-white/10 mx-2" />

                    <button className="hidden md:block text-sm font-medium text-gray-300 hover:text-white transition-colors">
                        Feedback
                    </button>

                    <button className="hidden md:block px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-sm font-medium transition-colors">
                        Upgrade
                    </button>

                    <button
                        onClick={() => onStartCreate()}
                        className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm font-bold shadow-lg shadow-blue-900/20 transition-all hover:scale-105 active:scale-95"
                    >
                        Create
                    </button>

                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 border-2 border-[#0F1014] cursor-pointer" />
                </div>
            </nav>

            {/* Hero Section */}
            <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-4">

                {/* Floating Icons Grid (Absolute) */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <FloatingCard icon={BookOpen} color="text-emerald-400" bg="bg-emerald-500/10" className="top-[20%] left-[15%] animate-float-slow" delay={0} />
                    <FloatingCard icon={Zap} color="text-yellow-400" bg="bg-yellow-500/10" className="top-[15%] right-[20%] animate-float-slower" delay={1} />
                    <FloatingCard icon={Atom} color="text-cyan-400" bg="bg-cyan-500/10" className="bottom-[30%] left-[20%] animate-float" delay={2} />
                    <FloatingCard icon={Waves} color="text-pink-400" bg="bg-pink-500/10" className="bottom-[25%] right-[15%] animate-float-slow" delay={3} />
                    <FloatingCard icon={Mic} color="text-purple-400" bg="bg-purple-500/10" className="top-[40%] left-[5%] animate-float-slower" delay={1.5} />
                    <FloatingCard icon={Globe} color="text-blue-400" bg="bg-blue-500/10" className="top-[50%] right-[5%] animate-float" delay={0.5} />
                </div>

                {/* Main Content */}
                <div className="relative z-20 flex flex-col items-center w-full max-w-3xl text-center space-y-8">

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
                        Imagine an <br />
                        <span className="relative inline-block px-2">
                            <span className="absolute inset-0 bg-blue-600/20 -skew-x-6 rounded-lg" />
                            <span className="relative text-blue-400 selection:bg-blue-500 selection:text-white">Explainer Video</span>
                        </span>
                    </h1>

                    <p className="text-xl text-gray-400 max-w-xl mx-auto">
                        Turn any topic into an engaging video, podcast, or presentation in seconds using AI.
                    </p>

                    {/* Search Input */}
                    <div className="w-full max-w-2xl relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <form onSubmit={handleSearch} className="relative flex items-center bg-[#1A1B20] border border-white/10 rounded-full p-2 shadow-2xl transition-all focus-within:border-blue-500/50 focus-within:bg-[#1E1F25]">
                            <div className="pl-6 pr-4 text-gray-500">
                                <Sparkles className="w-5 h-5" />
                            </div>
                            <input
                                type="text"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                placeholder="What you want to learn about..."
                                className="flex-1 bg-transparent border-none outline-none text-lg text-white placeholder:text-gray-500 h-12"
                                autoFocus
                            />
                            <button
                                type="submit"
                                className="ml-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold shadow-lg flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
                            >
                                <span>Create</span>
                                <Sparkles className="w-4 h-4 fill-white/20" />
                            </button>
                        </form>
                    </div>

                    {/* Topic Pills */}
                    <div className="flex flex-wrap justify-center gap-3 pt-4">
                        <TopicPill icon={Atom} label="Physics" onClick={() => onStartCreate("Quantum Physics")} />
                        <TopicPill icon={BookOpen} label="History" onClick={() => onStartCreate("The Roman Empire")} />
                        <TopicPill icon={Zap} label="Tech" onClick={() => onStartCreate("Artificial Intelligence")} />
                        <TopicPill icon={Globe} label="Climate" onClick={() => onStartCreate("Climate Change Solutions")} />
                    </div>

                    {/* File Upload Link */}
                    <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mt-4 group">
                        <FileText className="w-4 h-4 group-hover:text-blue-400 transition-colors" />
                        <span>Create from document</span>
                    </button>

                </div>
            </main>

            {/* Bottom Section */}
            <div className="relative z-20 w-full border-t border-white/5 bg-[#0F1014]/80 backdrop-blur-sm mt-auto">
                <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-2">
                        <h3 className="text-lg font-bold text-white">What is Imagine Explainers?</h3>
                        <p className="text-sm text-gray-400 max-w-md">
                            A next-generation AI engine that transforms complex text and data into beautiful, easy-to-understand video narratives.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Peek Card */}
                        <div className="bg-[#1A1B20] border border-white/10 rounded-xl p-4 flex items-center gap-4 shadow-xl max-w-xs transform translate-y-2 hover:translate-y-0 transition-transform cursor-pointer">
                            <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-blue-400" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-white">New Feature</p>
                                <p className="text-xs text-gray-400">Generate Podcasts with 2 speakers</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}

// Sub-components

function FloatingCard({ icon: Icon, color, bg, className, delay }: any) {
    return (
        <div
            className={cn(
                "absolute w-16 h-16 rounded-2xl border border-white/5 backdrop-blur-md flex items-center justify-center shadow-2xl",
                "bg-[#1A1B20]/80", // Darker background for contrast
                className
            )}
            style={{ animationDelay: `${delay}s` }}
        >
            <div className={cn("p-3 rounded-xl", bg)}>
                <Icon className={cn("w-6 h-6", color)} />
            </div>
        </div>
    );
}

function TopicPill({ icon: Icon, label, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all text-sm font-medium text-gray-300 hover:text-white"
        >
            <Icon className="w-3.5 h-3.5 opacity-70" />
            <span>{label}</span>
        </button>
    );
}
