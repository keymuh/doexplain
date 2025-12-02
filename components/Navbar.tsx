"use client";

import React from 'react';
import {
    Search,
    Globe,
    Sparkles,
    History,
    ChevronDown,
    Moon,
    Sun
} from 'lucide-react';
import Link from 'next/link';
import { useTheme } from "next-themes";

export function Navbar() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    return (
        <nav className="flex items-center justify-between px-6 py-4 relative z-50 border-b border-white/5 bg-[#0F1014]">
            <div className="flex items-center gap-8">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 cursor-pointer group">
                    <img
                        src={theme === "dark" ? "/logo-white.png" : "/logo-blue.png"}
                        alt="DoExplain Logo"
                        className="h-8 w-auto object-contain"
                    />
                </Link>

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

                <button className="hidden md:block px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-sm font-medium text-white transition-colors">
                    Upgrade
                </button>

                <Link
                    href="/"
                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm font-bold shadow-lg shadow-blue-900/20 transition-all hover:scale-105 active:scale-95"
                >
                    Create
                </Link>

                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 border-2 border-[#0F1014] cursor-pointer" />
            </div>
        </nav>
    );
}
