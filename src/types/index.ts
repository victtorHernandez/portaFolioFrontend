

export type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';

export interface AuthUser {
    uid: string;
    email: string;
}

export interface LoginResponse {
    token: string;
    user: AuthUser;
}

export interface MeResponse {
    user: AuthUser;
}

export interface MultiLangText {
    es?: string;
    en?: string;
    [key: string]: string | undefined;
}

export interface Profile{
    id: string;
    fullName: string;
    avatarUrl: string | null;
    headline: MultiLangText;
    bio: MultiLangText;
    languages: string[];
    contactEmail: string;
    phone: string | null;
    location: string | null;
    githubUrl: string | null;
    linkedinUrl: string | null;
    updateAt?: string;
    resumeUrl: string | null;
}


export interface ProfileResponse {
    ok: boolean;
    profile?: Profile;
}

export type ProjectStatus = 'IN_DEVELOPMENT' | 'DEPLOYED';

export interface Project {
    id: string;
    slug: string;
    title: MultiLangText;
    description: MultiLangText;
    shortDescription?: MultiLangText | null;
    coverImageUrl: string;
    presentationVideoUrl?: string | null;
    demoVideoUrl?: string | null;
    skills: string[];
    keywords: string[];
    demoUrl: string | null;
    repoUrl: string | null;
    published: boolean;
    createdAt?: string;
    updatedAt: string;
    status: ProjectStatus;
}


export interface ProjectsResponse {
    ok: boolean;
    projects: Project[];
}

export interface ProjectResponse{
    ok: boolean;
    project: Project;
}
