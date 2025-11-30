"use client";

import { Search } from "lucide-react";

interface TopicInputProps {
    value: string;
    onChange: (value: string) => void;
}

export function TopicInput({ value, onChange }: TopicInputProps) {
    return (
        <div className="w-full max-w-4xl mx-auto mb-8">
            <label htmlFor="topic" className="sr-only">
                Topic
            </label>
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                    <Search className="h-6 w-6 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
                <input
                    type="text"
                    name="topic"
                    id="topic"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="block w-full pl-16 pr-4 py-6 bg-secondary/50 border border-border rounded-xl text-lg md:text-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-lg hover:bg-secondary/80"
                    placeholder="What documentary or topic do you want to explore?"
                />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <span className="text-xs text-muted-foreground border border-border px-2 py-1 rounded">Enter</span>
                </div>
            </div>

            <div className="flex flex-wrap gap-2 justify-center mt-4">
                {["Explain Quantum Physics", "History of Rome", "Future of AI", "Deep Sea Exploration"].map((starter) => (
                    <button
                        key={starter}
                        onClick={() => onChange(starter)}
                        className="text-xs px-3 py-1.5 rounded-full bg-secondary/30 hover:bg-secondary/60 text-muted-foreground hover:text-foreground transition-colors border border-transparent hover:border-border cursor-pointer"
                    >
                        {starter}
                    </button>
                ))}
            </div>
        </div>
    );
}
