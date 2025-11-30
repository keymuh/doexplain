"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { getProjects, getProjectsSupabase, Project, deleteProject } from "@/lib/storage";
import Link from "next/link";
import { Play, Calendar, Trash2 } from "lucide-react";

export default function MyVideos() {
    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        const loadProjects = async () => {
            // 1. Load local projects immediately
            const localProjects = getProjects();
            setProjects(localProjects);

            // 2. Fetch Supabase projects
            const supabaseProjects = await getProjectsSupabase();

            // 3. Merge (deduplicate by ID)
            const allProjects = [...localProjects];
            supabaseProjects.forEach(sp => {
                if (!allProjects.find(p => p.id === sp.id)) {
                    allProjects.push(sp);
                }
            });

            // Sort by createdAt desc
            allProjects.sort((a, b) => b.createdAt - a.createdAt);

            setProjects(allProjects);
        };

        loadProjects();
    }, []);

    const handleDelete = (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (confirm("Are you sure you want to delete this video?")) {
            deleteProject(id);
            // TODO: Add deleteProjectSupabase(id)
            setProjects(prev => prev.filter(p => p.id !== id));
        }
    };

    return (
        <main className="min-h-screen bg-background text-foreground pb-20">
            <Navigation />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
                <h1 className="text-3xl font-bold mb-8">My Videos</h1>

                {projects.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground text-lg mb-4">No videos created yet.</p>
                        <Link href="/" className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
                            Create your first video
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            <Link href={`/video/${project.id}`} key={project.id} className="group block bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg">
                                <div className="aspect-video bg-muted relative">
                                    {project.thumbnailUrl ? (
                                        <img src={project.thumbnailUrl} alt={project.topic} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-secondary/50">
                                            <Play className="w-12 h-12 text-muted-foreground opacity-50" />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                        <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center text-white shadow-lg transform scale-90 group-hover:scale-100 transition-all">
                                            <Play className="w-5 h-5 ml-1" />
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="font-semibold line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                                            {project.topic}
                                        </h3>
                                        <button
                                            onClick={(e) => handleDelete(project.id, e)}
                                            className="text-muted-foreground hover:text-destructive transition-colors p-1"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                                        <Calendar className="w-3 h-3" />
                                        <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
