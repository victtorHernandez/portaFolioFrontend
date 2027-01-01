import {
    useEffect,
    useRef,
    useState,
    type ChangeEvent,
    type CSSProperties,
    type FormEvent,
} from 'react';
import { useNavigate } from 'react-router-dom';
import type { AxiosError } from 'axios';
import toast from 'react-hot-toast';

import { portfolioApi } from '../api/portfolioApi';
import { useAuthStore } from '../hooks/useAuthStore';
import { ActionButton } from '../components/admin/ActionButton';
import { AdminPageHeader } from '../components/admin/AdminPageHeader';
import { AdminNavigation } from '../components/admin/AdminNavigation';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { ProjectCoverSection } from '../components/admin/projects/ProjectCoverSection';
import { ProjectDetailsForm } from '../components/admin/projects/ProjectDetailsForm';
import { ProjectList } from '../components/admin/projects/ProjectList';
import { DeleteProjectModal } from '../components/admin/projects/DeleteProjectModal';
import { useTheme } from '../hooks/useTheme';
import { ThemeToggle } from '../components/ThemeToggle';
import { LanguageSelector } from '../components/LanguageSelector';
import type {
    Project,
    ProjectResponse,
    ProjectsResponse,
    ProjectStatus,
} from '../types';

export const AdminProjectsPage = () => {
    const { user, startLogout } = useAuthStore();
    const { theme } = useTheme();
    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const { isMobile, isTablet } = useResponsiveLayout();

    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [slug, setSlug] = useState('');
    const [titleEs, setTitleEs] = useState('');
    const [titleEn, setTitleEn] = useState('');
    const [descEs, setDescEs] = useState('');
    const [descEn, setDescEn] = useState('');
    const [shortDescEs, setShortDescEs] = useState('');
    const [shortDescEn, setShortDescEn] = useState('');
    const [skillsInput, setSkillsInput] = useState('');
    const [keywordsInput, setKeywordsInput] = useState('');
    const [demoUrl, setDemoUrl] = useState('');
    const [repoUrl, setRepoUrl] = useState('');
    const [published, setPublished] = useState(true);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [selectedPresentationVideo, setSelectedPresentationVideo] = useState<File | null>(null);
    const [selectedPresentationVideoPreview, setSelectedPresentationVideoPreview] = useState<string | null>(null);
    const [selectedDemoVideo, setSelectedDemoVideo] = useState<File | null>(null);
    const [selectedDemoVideoPreview, setSelectedDemoVideoPreview] = useState<string | null>(null);
    const [removePresentationVideo, setRemovePresentationVideo] = useState(false);
    const [removeDemoVideo, setRemoveDemoVideo] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [status, setStatus] = useState<ProjectStatus>('DEPLOYED');
    const handleLogout = () => {
        startLogout();
        window.location.replace('/');
    };

    const handleViewPortfolio = () => {
        navigate('/');
    };
    const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        let isActive = true;

        const fetchProjects = async () => {
            try {
                const { data } = await portfolioApi.get<ProjectsResponse>('/projects/admin');
                if (isActive) {
                    setProjects(data.projects ?? []);
                }
            } catch {
                if (isActive) {
                    toast.error('No se pudieron cargar los proyectos.');
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        void fetchProjects();
        return () => {
            isActive = false;
        };
    }, []);

    useEffect(() => {
        return () => {
            if (previewUrl?.startsWith('blob:')) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl]);

    useEffect(() => {
        return () => {
            if (selectedPresentationVideoPreview?.startsWith('blob:')) {
                URL.revokeObjectURL(selectedPresentationVideoPreview);
            }
        };
    }, [selectedPresentationVideoPreview]);

    useEffect(() => {
        return () => {
            if (selectedDemoVideoPreview?.startsWith('blob:')) {
                URL.revokeObjectURL(selectedDemoVideoPreview);
            }
        };
    }, [selectedDemoVideoPreview]);

    const resetForm = () => {
        setEditingId(null);
        setSlug('');
        setTitleEs('');
        setTitleEn('');
        setDescEs('');
        setDescEn('');
        setShortDescEs('');
        setShortDescEn('');
        setSkillsInput('');
        setKeywordsInput('');
        setDemoUrl('');
        setRepoUrl('');
        setPublished(true);
        setSelectedFile(null);
        setSelectedPresentationVideo(null);
        setSelectedPresentationVideoPreview(null);
        setSelectedDemoVideo(null);
        setSelectedDemoVideoPreview(null);
        setRemovePresentationVideo(false);
        setRemoveDemoVideo(false);
        setPreviewUrl(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        setStatus('DEPLOYED')
    };

    const handleEditClick = (project: Project) => {
        setEditingId(project.id);
        setSlug(project.slug);
        setTitleEs(project.title?.es ?? '');
        setTitleEn(project.title?.en ?? '');
        setDescEs(project.description?.es ?? '');
        setDescEn(project.description?.en ?? '');
        setShortDescEs(project.shortDescription?.es ?? '');
        setShortDescEn(project.shortDescription?.en ?? '');
        setSkillsInput((project.skills ?? []).join(', '));
        setKeywordsInput((project.keywords ?? []).join(', '));
        setDemoUrl(project.demoUrl ?? '');
        setRepoUrl(project.repoUrl ?? '');
        setPublished(project.published);
        setSelectedFile(null);
        setSelectedPresentationVideo(null);
        setSelectedPresentationVideoPreview(null);
        setSelectedDemoVideo(null);
        setSelectedDemoVideoPreview(null);
        setRemovePresentationVideo(false);
        setRemoveDemoVideo(false);
        setPreviewUrl(project.coverImageUrl);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setStatus(project.status || 'DEPLOYED');
    };

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            toast.error('Formato permitido: JPEG, PNG o WebP.');
            event.target.value = '';
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error('La imagen debe pesar máximo 5 MB.');
            event.target.value = '';
            return;
        }

        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
    };

    const handlePresentationVideoChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!['image/gif', 'video/mp4', 'video/webm', 'video/quicktime'].includes(file.type)) {
            toast.error('Formato permitido: GIF, MP4, WebM o MOV.');
            event.target.value = '';
            return;
        }
        if (file.size > 50 * 1024 * 1024) {
            toast.error('El video debe pesar máximo 50 MB.');
            event.target.value = '';
            return;
        }

        setSelectedPresentationVideo(file);
        setSelectedPresentationVideoPreview(URL.createObjectURL(file));
        setRemovePresentationVideo(false);
    };

    const handleDemoVideoChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!['video/mp4', 'video/webm', 'video/quicktime'].includes(file.type)) {
            toast.error(file.type === 'image/gif'
                ? 'El video de demo no admite GIF. Usa MP4, WebM o MOV.'
                : 'Formato permitido: MP4, WebM o MOV.');
            event.target.value = '';
            return;
        }
        if (file.size > 50 * 1024 * 1024) {
            toast.error('El video debe pesar máximo 50 MB.');
            event.target.value = '';
            return;
        }

        setSelectedDemoVideo(file);
        setSelectedDemoVideoPreview(URL.createObjectURL(file));
        setRemoveDemoVideo(false);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!editingId && !selectedFile) {
            toast.error('La imagen de portada es obligatoria para crear un proyecto.');
            return;
        }

        const skills = skillsInput
            .split(',')
            .map((skill) => skill.trim())
            .filter(Boolean);
        const keywords = keywordsInput
            .split(',')
            .map((keyword) => keyword.trim())
            .filter(Boolean);

        const formData = new FormData();
        formData.append('slug', slug.trim().toLowerCase());
        formData.append(
            'title',
            JSON.stringify({ es: titleEs.trim(), en: titleEn.trim() })
        );
        formData.append(
            'description',
            JSON.stringify({ es: descEs.trim(), en: descEn.trim() })
        );
        formData.append(
            'shortDescription',
            JSON.stringify({ es: shortDescEs.trim(), en: shortDescEn.trim() })
        );
        formData.append('skills', JSON.stringify(skills));
        formData.append('keywords', JSON.stringify(keywords));
        formData.append('demoUrl', demoUrl.trim());
        formData.append('repoUrl', repoUrl.trim());
        formData.append('published', String(published));
        formData.append('status', status);
        if (selectedFile) {
            formData.append('coverImage', selectedFile);
        }
        if (selectedPresentationVideo) {
            formData.append('presentationVideo', selectedPresentationVideo);
        }
        if (selectedDemoVideo) {
            formData.append('demoVideo', selectedDemoVideo);
        }
        if (removePresentationVideo && !selectedPresentationVideo) {
            formData.append('removePresentationVideo', 'true');
        }
        if (removeDemoVideo && !selectedDemoVideo) {
            formData.append('removeDemoVideo', 'true');
        }

        setSaving(true);
        try {
            if (editingId) {
                const { data } = await portfolioApi.patch<ProjectResponse>(
                    `/projects/${editingId}`,
                    formData
                );
                setProjects((current) =>
                    current.map((project) =>
                        project.id === editingId ? data.project : project
                    )
                );
                toast.success('Proyecto actualizado correctamente.');
            } else {
                const { data } = await portfolioApi.post<ProjectResponse>(
                    '/projects',
                    formData
                );
                setProjects((current) => [data.project, ...current]);
                toast.success('Proyecto creado correctamente.');
            }
            resetForm();
        } catch (error) {
            const axiosError = error as AxiosError<{ msg?: string }>;
            toast.error(
                axiosError.response?.data?.msg ||
                'No se pudo guardar el proyecto.'
            );
        } finally {
            setSaving(false);
        }
    };

    const handleConfirmDelete = async () => {
        if (!projectToDelete) return;

        setDeleting(true);
        try {
            await portfolioApi.delete(`/projects/${projectToDelete.id}`);
            setProjects((current) =>
                current.filter((project) => project.id !== projectToDelete.id)
            );
            toast.success('Proyecto eliminado.');
            if (editingId === projectToDelete.id) {
                resetForm();
            }
            setProjectToDelete(null);
        } catch {
            toast.error('No se pudo eliminar el proyecto.');
        } finally {
            setDeleting(false);
        }
    };

    const pageStyle: CSSProperties = {
        minHeight: '100vh',
        background: theme === 'dark' ? '#0F172A' : '#F5F6FA',
        color: theme === 'dark' ? '#F8FAFC' : '#1E293B',
        fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        boxSizing: 'border-box',
    };

    const shellStyle: CSSProperties = {
        maxWidth: 1180,
        margin: '0 auto',
        padding: isMobile ? '20px 16px 40px' : '32px 24px 56px',
        boxSizing: 'border-box',
    };

    const cardStyle: CSSProperties = {
        background: theme === 'dark' ? '#1E293B' : '#FFFFFF',
        border: `1px solid ${theme === 'dark' ? '#334155' : '#E8EAF2'}`,
        borderRadius: 16,
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.055)',
        boxSizing: 'border-box',
    };

    const fieldStyle: CSSProperties = {
        width: '100%',
        minHeight: 46,
        boxSizing: 'border-box',
        border: '1px solid #DDE1EA',
        borderRadius: 10,
        background: '#FFFFFF',
        color: '#1E293B',
        padding: '0.75rem 0.85rem',
        font: 'inherit',
        outline: 'none',
    };

    const labelStyle: CSSProperties = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.5rem',
        marginBottom: '0.5rem',
        color: '#334155',
        fontSize: '0.875rem',
        fontWeight: 700,
    };



    return (
        <main style={pageStyle}>
            <div style={shellStyle}>
                <AdminPageHeader
                    title="Gestión de proyectos"
                    description="Crea, edita y organiza los proyectos visibles en tu portafolio."
                    email={user?.email}
                    isMobile={isMobile}
                    actions={
                        <>
                            <LanguageSelector />
                            <ThemeToggle />
                            <ActionButton onClick={handleViewPortfolio} fullWidth={isMobile}>
                                Ver portafolio
                            </ActionButton>
                            <ActionButton onClick={handleLogout} variant="secondary" fullWidth={isMobile}>
                                Cerrar sesión
                            </ActionButton>
                        </>
                    }
                />
                <AdminNavigation active="projects" />

                <form onSubmit={handleSubmit}>
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: isMobile
                                ? '1fr'
                                : isTablet
                                    ? '220px minmax(0, 1fr)'
                                    : '280px minmax(0, 1fr)',
                            gap: isMobile ? '1rem' : '1.25rem',
                            alignItems: 'start',
                        }}
                    >
                        <ProjectCoverSection
                            isMobile={isMobile}
                            cardStyle={cardStyle}
                            previewUrl={previewUrl}
                            saving={saving}
                            fileInputRef={fileInputRef}
                            onFileChange={handleFileChange}
                        />
                        <ProjectDetailsForm
                            isMobile={isMobile}
                            cardStyle={cardStyle}
                            fieldStyle={fieldStyle}
                            labelStyle={labelStyle}
                            saving={saving}
                            editingId={editingId}
                            slug={slug}
                            titleEs={titleEs}
                            titleEn={titleEn}
                            descEs={descEs}
                            descEn={descEn}
                            shortDescEs={shortDescEs}
                            shortDescEn={shortDescEn}
                            skillsInput={skillsInput}
                            keywordsInput={keywordsInput}
                            demoUrl={demoUrl}
                            repoUrl={repoUrl}
                            published={published}
                            status={status}
                            selectedPresentationVideoName={selectedPresentationVideo?.name ?? null}
                            selectedPresentationVideoPreview={selectedPresentationVideoPreview}
                            selectedPresentationVideoIsGif={selectedPresentationVideo?.type === 'image/gif'}
                            selectedDemoVideoName={selectedDemoVideo?.name ?? null}
                            selectedDemoVideoPreview={selectedDemoVideoPreview}
                            removePresentationVideo={removePresentationVideo}
                            removeDemoVideo={removeDemoVideo}
                            hasExistingPresentationVideo={Boolean(projects.find((project) => project.id === editingId)?.presentationVideoUrl)}
                            existingPresentationVideoUrl={projects.find((project) => project.id === editingId)?.presentationVideoUrl ?? null}
                            hasExistingDemoVideo={Boolean(projects.find((project) => project.id === editingId)?.demoVideoUrl)}
                            existingDemoVideoUrl={projects.find((project) => project.id === editingId)?.demoVideoUrl ?? null}
                            setSlug={setSlug}
                            setTitleEs={setTitleEs}
                            setTitleEn={setTitleEn}
                            setDescEs={setDescEs}
                            setDescEn={setDescEn}
                            setShortDescEs={setShortDescEs}
                            setShortDescEn={setShortDescEn}
                            setSkillsInput={setSkillsInput}
                            setKeywordsInput={setKeywordsInput}
                            setDemoUrl={setDemoUrl}
                            setRepoUrl={setRepoUrl}
                            setPublished={setPublished}
                            setStatus={setStatus}
                            onPresentationVideoChange={handlePresentationVideoChange}
                            onDemoVideoChange={handleDemoVideoChange}
                            setRemovePresentationVideo={setRemovePresentationVideo}
                            setRemoveDemoVideo={setRemoveDemoVideo}
                            resetForm={resetForm}
                        />
                    </div>
                </form>

                <ProjectList
                    isMobile={isMobile}
                    isTablet={isTablet}
                    cardStyle={cardStyle}
                    projects={projects}
                    loading={loading}
                    onEdit={handleEditClick}
                    onDelete={setProjectToDelete}
                />

                {projectToDelete && (
                    <DeleteProjectModal
                        isMobile={isMobile}
                        cardStyle={cardStyle}
                        project={projectToDelete}
                        deleting={deleting}
                        onCancel={() => setProjectToDelete(null)}
                        onConfirm={handleConfirmDelete}
                    />
                )}
            </div>
        </main>
    );
};
