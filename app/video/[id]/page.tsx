"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { ProjectWorkspace } from "@/components/ProjectWorkspace";
import { getProjectById, Project } from "@/lib/storage";

export default function VideoPage() {
    const params = useParams();
    const router = useRouter();
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            const found = getProjectById(params.id as string);
            if (found) {
                setProject(found);
            } else {
                router.push("/my-videos");
            }
            setLoading(false);
        }
    }, [params.id, router]);

    if (loading) {
        return (
            <main className="min-h-screen bg-background text-foreground">
                <Navigation />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 animate-pulse">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Main Content Skeleton */}
                        <div className="lg:w-2/3 space-y-6">
                            <div className="w-full aspect-video bg-secondary rounded-xl" />
                            <div className="space-y-4">
                                <div className="h-8 w-3/4 bg-secondary rounded" />
                                <div className="flex gap-4">
                                    <div className="h-10 w-32 bg-secondary rounded-full" />
                                    <div className="h-10 w-24 bg-secondary rounded-full" />
                                    <div className="h-10 w-24 bg-secondary rounded-full" />
                                </div>
                                <div className="h-32 w-full bg-secondary rounded-xl" />
                            </div>
                        </div>

                        {/* Sidebar Skeleton */}
                        <div className="lg:w-1/3 space-y-6">
                            <div className="h-8 w-1/2 bg-secondary rounded" />
                            <div className="space-y-4">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="flex gap-2">
                                        <div className="w-40 aspect-video bg-secondary rounded-lg" />
                                        <div className="flex-1 space-y-2">
                                            <div className="h-4 w-full bg-secondary rounded" />
                                            <div className="h-3 w-2/3 bg-secondary rounded" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    if (!project) return null;

    return (
        <main className="min-h-screen bg-background text-foreground pb-20">
            <Navigation />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
                <ProjectWorkspace
                    topic={project.topic}
                    deck={project.deck}
                    script={project.script}
                    research={project.research}
                    audioUrl={project.audioUrl}
                />
            </div>
        </main>
    );
}
