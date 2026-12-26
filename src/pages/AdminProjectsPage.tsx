import {
    useEffect,
    useRef,
    useState,
    type ChangeEvent,
    type FormEvent,
} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { AxiosError } from 'axios';
import toast from 'react-hot-toast';

import { portfolioApi } from '../api/portfolioApi';
import { useAuthStore } from '../hooks/useAuthStore';
import { AuthLoadingScreen } from '../components/AuthLoadingScreen';
import type { Project, ProjectResponse, ProjectsResponse } from '../types';

export const AdminProjectsPage = () => {
    const { startLogout } = useAuthStore();
    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [slug, setSlug] = useState('');
    const [titleEs, setTitleEs] = useState('');
    const [titleEn, setTitleEn] = useState('');
    const [descEs, setDescEs] = useState('');
    const [descEn, setDescEn] = useState('');
    const [skillsInput, setSkillsInput] = useState('');
    const [demoUrl, setDemoUrl] = useState('');
    const [repoUrl, setRepoUrl] = useState('');
    const [published, setPublished] = useState(true);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const handleLogout = () => {
        navigate('/', { replace: true });
        startLogout();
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

    const resetForm = () => {
        setEditingId(null);
        setSlug('');
        setTitleEs('');
        setTitleEn('');
        setDescEs('');
        setDescEn('');
        setSkillsInput('');
        setDemoUrl('');
        setRepoUrl('');
        setPublished(true);
        setSelectedFile(null);
        setPreviewUrl(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleEditClick = (project: Project) => {
        setEditingId(project.id);
        setSlug(project.slug);
        setTitleEs(project.title?.es ?? '');
        setTitleEn(project.title?.en ?? '');
        setDescEs(project.description?.es ?? '');
        setDescEn(project.description?.en ?? '');
        setSkillsInput((project.skills ?? []).join(', '));
        setDemoUrl(project.demoUrl ?? '');
        setRepoUrl(project.repoUrl ?? '');
        setPublished(project.published);
        setSelectedFile(null);
        setPreviewUrl(project.coverImageUrl);
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
        formData.append('skills', JSON.stringify(skills));
        formData.append('demoUrl', demoUrl.trim());
        formData.append('repoUrl', repoUrl.trim());
        formData.append('published', String(published));
        if (selectedFile) {
            formData.append('coverImage', selectedFile);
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

    return (
        <main className="container">
            <header className="topbar">
                <h1>Gestión de proyectos</h1>
                <div className="topbar__actions">
                    <Link to="/admin" className="btn-secondary">Perfil</Link>
                    <Link to="/" className="btn-secondary">Ver sitio</Link>
                    <button type="button" className="btn-secondary" onClick={handleLogout}>
                        Cerrar sesión
                    </button>
                </div>
            </header>

            <section>
                <h2>{editingId ? 'Editar proyecto' : 'Nuevo proyecto'}</h2>
                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="proj-slug">Slug (URL única)</label>
                        <input
                            id="proj-slug"
                            type="text"
                            required
                            placeholder="mi-proyecto-web"
                            value={slug}
                            onChange={(event) => setSlug(event.target.value)}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="proj-title-es">Título (ES)</label>
                            <input
                                id="proj-title-es"
                                type="text"
                                required
                                value={titleEs}
                                onChange={(event) => setTitleEs(event.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="proj-title-en">Título (EN)</label>
                            <input
                                id="proj-title-en"
                                type="text"
                                value={titleEn}
                                onChange={(event) => setTitleEn(event.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="proj-desc-es">Descripción (ES)</label>
                            <textarea
                                id="proj-desc-es"
                                rows={4}
                                required
                                value={descEs}
                                onChange={(event) => setDescEs(event.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="proj-desc-en">Descripción (EN)</label>
                            <textarea
                                id="proj-desc-en"
                                rows={4}
                                value={descEn}
                                onChange={(event) => setDescEn(event.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="proj-skills">Skills separadas por comas</label>
                        <input
                            id="proj-skills"
                            type="text"
                            placeholder="React, TypeScript, Node.js"
                            value={skillsInput}
                            onChange={(event) => setSkillsInput(event.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="proj-demo">URL demo</label>
                        <input
                            id="proj-demo"
                            type="url"
                            placeholder="https://..."
                            value={demoUrl}
                            onChange={(event) => setDemoUrl(event.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="proj-repo">URL repositorio</label>
                        <input
                            id="proj-repo"
                            type="url"
                            placeholder="https://github.com/..."
                            value={repoUrl}
                            onChange={(event) => setRepoUrl(event.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Imagen de portada</label>
                        {previewUrl && (
                            <img
                                src={previewUrl}
                                alt="Previsualización"
                                style={{
                                    width: 220,
                                    height: 130,
                                    objectFit: 'cover',
                                    borderRadius: 8,
                                    display: 'block',
                                    marginBottom: '0.5rem',
                                }}
                            />
                        )}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleFileChange}
                        />
                    </div>

                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <input
                            type="checkbox"
                            checked={published}
                            onChange={(event) => setPublished(event.target.checked)}
                        />
                        Publicado (visible en el portafolio público)
                    </label>

                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <button type="submit" className="btn-primary" disabled={saving}>
                            {saving
                                ? 'Guardando...'
                                : editingId
                                    ? 'Actualizar proyecto'
                                    : 'Crear proyecto'}
                        </button>
                        {editingId && (
                            <button type="button" className="btn-secondary" onClick={resetForm}>
                                Cancelar edición
                            </button>
                        )}
                    </div>
                </form>
            </section>

            <section style={{ marginTop: '2.5rem' }}>
                <h2>Proyectos ({projects.length})</h2>
                {loading ? (
                    <AuthLoadingScreen type="projects" />
                ) : (
                    <div className="projects-grid">
                        {projects.map((project) => (
                            <article key={project.id} className="project-card">
                                <img
                                    src={project.coverImageUrl}
                                    alt={project.title?.es || project.slug}
                                    className="project-card__image"
                                />
                                <div className="project-card__body">
                                    <div
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            gap: '0.5rem',
                                        }}
                                    >
                                        <h3>{project.title?.es || project.slug}</h3>
                                        <span className="skills-badge">
                                            {project.published ? 'Publicado' : 'Borrador'}
                                        </span>
                                    </div>
                                    <div
                                        style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}
                                    >
                                        <button
                                            type="button"
                                            className="btn-secondary"
                                            onClick={() => handleEditClick(project)}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            type="button"
                                            className="btn-danger"
                                            onClick={() => setProjectToDelete(project)}
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            {projectToDelete && (
                <div className="modal-box">
                    <h3>¿Eliminar proyecto?</h3>
                    <p>
                        Se eliminará{' '}
                        <strong>{projectToDelete.title?.es || projectToDelete.slug}</strong>{' '}
                        junto con su portada de Cloudinary.
                    </p>
                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                        <button
                            type="button"
                            className="btn-danger"
                            onClick={handleConfirmDelete}
                            disabled={deleting}
                        >
                            {deleting ? 'Eliminando...' : 'Sí, eliminar'}
                        </button>
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => setProjectToDelete(null)}
                            disabled={deleting}
                        >
                            Cancelar
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
};
