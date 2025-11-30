import { supabase } from "./supabase";

export interface Project {
    id: string;
    topic: string;
    createdAt: number;
    deck: any;
    script: string;
    research: any;
    audioUrl?: string;
    thumbnailUrl?: string;
    userId?: string;
}

const STORAGE_KEY = "doexplainer_projects";

// --- Local Storage (Sync) ---

export const saveProject = (project: Omit<Project, "id" | "createdAt">): Project => {
    if (typeof window === "undefined") return {} as Project;

    const newProject: Project = {
        ...project,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
        thumbnailUrl: project.deck?.slides?.[0]?.imageUrl || ""
    };

    const existing = getProjects();
    const updated = [newProject, ...existing];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    // Fire and forget Supabase save
    saveProjectSupabase(newProject).catch(console.error);

    return newProject;
};

export const getProjects = (): Project[] => {
    if (typeof window === "undefined") return [];

    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        console.error("Failed to load projects", e);
        return [];
    }
};

export const getProjectById = (id: string): Project | undefined => {
    const projects = getProjects();
    return projects.find(p => p.id === id);
};

export const deleteProject = (id: string) => {
    const projects = getProjects();
    const updated = projects.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

// --- Supabase (Async) ---

export const saveProjectSupabase = async (project: Project) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
        .from('projects')
        .insert({
            id: project.id,
            user_id: user.id,
            topic: project.topic,
            data: project, // Store full JSON blob
            created_at: new Date(project.createdAt).toISOString()
        });

    if (error) console.error("Supabase save error:", error);
};

export const getProjectsSupabase = async (): Promise<Project[]> => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

    if (error) {
        console.error("Supabase fetch error:", error);
        return [];
    }

    return data.map((row: any) => row.data as Project);
};
