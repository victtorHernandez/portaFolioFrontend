import {useEffect, useMemo, useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {portfolioApi} from '../api/portfolioApi';
import { CustomDropdown } from '../components/CustomDropdown';
import { ProjectCard } from '../components/ProjectCard';
import type {Profile, ProfileResponse, Project, ProjectsResponse} from '../types';
import type { AxiosError } from 'axios';
import {ContactForm} from '../components/ContactForm';
import { AuthLoadingScreen } from '../components/AuthLoadingScreen';
import { VideoBackground } from '../components/VideoBackground';
import {ThemeToggle} from '../components/ThemeToggle';
import { buildProjectTechStack } from '../config/techStack';
import { useAuthStore } from '../hooks/useAuthStore';
import { useLanguage } from '../hooks/useLanguage';
import { LanguageSelector } from '../components/LanguageSelector';

const HERO_VIDEO_URL ='https://res.cloudinary.com/tixdsxh7/video/upload/v1798517331/157540-815078265.mp4';
// Agrega aquí el enlace del segundo video para el modo oscuro.
const HERO_DARK_VIDEO_URL = 'https://res.cloudinary.com/tixdsxh7/video/upload/v1798517398/5791547-hd_1920_1080_24fps.mp4';
const HERO_POSTER_URL = 'https://res.cloudinary.com/tixdsxh7/video/upload/so_0,f_jpg/v1798323567/157540-815078265.jpg';
const HERO_DARK_POSTER_URL = 'https://res.cloudinary.com/tixdsxh7/video/upload/so_0,f_jpg/v1798323558/5791547-hd_1920_1080_24fps.jpg';

const normalizeSkill = (skill: string) =>
    skill
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

export const HomePage = () =>{
    const { status } = useAuthStore();
    const { lang } = useLanguage();
    const [profile, setProfile] = useState<Profile | null>(null);
    const [projects, setProjects] = useState<Project[]>([]);
    const [search, setSearch] = useState('');
    const [selectedSkill, setSelectedSkill] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const galleryRef = useRef<HTMLElement | null>(null);
    const contactRef = useRef<HTMLDivElement | null>(null);
    const [isContactHighlighted, setIsContactHighlighted] = useState(false);

    useEffect(() =>{
        const fetchPublicData = async () =>{
            try {
                const [profileRes, projectsRes] = await Promise.all([
                    portfolioApi.get<ProfileResponse>('/profile'),
                    portfolioApi.get<ProjectsResponse>('/projects'),
                ]);
                setProfile(profileRes.data.profile ?? null);
                setProjects(projectsRes.data.projects ?? []);
            }catch(error){
                const axiosError = error as AxiosError;
                if (!axiosError.response) {
                    setError('No se pudo conectar con el servidor. Verifica que el backend esté encendido.');
                } else {
                    setError('No se pudo cargar el portafolio. Revisa la conexión con el backend.');
                }
            }finally{
                setLoading(false);
            }
        };

        fetchPublicData();
    },[]);


    const skillsOptions = useMemo(() =>{
        const uniqueSkills = new Map<string, string>();

        projects.flatMap((project) => project.skills ?? []).forEach((skill) => {
            const trimmed = skill.trim();
            if (!trimmed) return;
            const normalized = normalizeSkill(trimmed);
            if (!uniqueSkills.has(normalized)) {
                uniqueSkills.set(normalized, trimmed);
            }
        });

        const sortedSkills = Array.from(uniqueSkills.values()).sort((a, b) =>
            a.localeCompare(b),
        );

        return [
            {value: '', label: lang === 'en' ? 'All skills' : 'Todas las skills'},
            ...sortedSkills.map((skill) => ({value: skill, label: skill})),
        ];
    }, [projects, lang]);


    const filteredProjects = useMemo(() =>{
        const q = search.trim().toLowerCase();
        const normalizedSelectedSkill = normalizeSkill(selectedSkill);
        return projects.filter((project) =>{
            const matchesSkills =
                !normalizedSelectedSkill ||
                (project.skills ?? []).some(
                    (skill) => normalizeSkill(skill) === normalizedSelectedSkill,
                );
            const title = (project.title?.[lang] || project.title?.es || '').toLowerCase();
            const desc = (project.description?.[lang] || project.description?.es || '').toLowerCase();
            const matchesSearch = !q || title.includes(q) || desc.includes(q);
            return matchesSkills && matchesSearch;
        });
    }, [projects, selectedSkill, search, lang]);

    const projectTechStack = useMemo(
        () => buildProjectTechStack(projects.map((project) => project.skills ?? [])),
        [projects],
    );

    const handleTechnologyClick = (technologyName: string) => {
        const nextSkill =
            normalizeSkill(selectedSkill) === normalizeSkill(technologyName)
                ? ''
                : technologyName;

        setSelectedSkill(nextSkill);
        setSearch('');

        window.requestAnimationFrame(() => {
            galleryRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        });
    };

    const handleContactClick = () => {
        setIsContactHighlighted(true);
        contactRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
        window.setTimeout(() => setIsContactHighlighted(false), 1000);
    };

    if(loading) return <AuthLoadingScreen type="portfolio" />

    if(error || !profile) return <main className="container"><p role="alert">{error || 'sin datos'}</p></main>;

    return (
        <main 
        className="container">
            {/* Barra Superior*/}
            <header className="topbar">
                
                <span className="topbar__brand">{profile.fullName} / Portfolio</span>

                
                <div className="topbar__actions">
                    <LanguageSelector />
                    <ThemeToggle />
                    <Link
                        to={status === 'authenticated' ? '/admin' : '/login'}
                        className="btn-link"
                    >
                        {status === 'authenticated' ? 'Ver perfil' : 'Login'}
                    </Link>
                </div>
            </header>
            {/* Hero*/}
            <section
                className="hero"
                style={{
                    position: 'relative',
                    isolation: 'isolate',
                    overflow: 'hidden',
                }}
            >
                <VideoBackground
                    src={HERO_VIDEO_URL}
                    darkSrc={HERO_DARK_VIDEO_URL}
                    poster={HERO_POSTER_URL}
                    darkPoster={HERO_DARK_POSTER_URL}
                    overlay={0.5}
                    overlayColor="#000000"
                    position="center"
                />

                <div className="hero__grid">
                    <aside className="hero__profile-card" aria-label="Perfil y redes sociales">
                        {profile.avatarUrl && (
                            <img
                                src={profile.avatarUrl}
                                alt={profile.fullName}
                                className="hero__avatar"
                            />
                        )}
                        <h2 className="hero__profile-name">{profile.fullName}</h2>
                        <p className="hero__profile-role">
                            {profile.headline?.[lang] || profile.headline?.es || ''}
                        </p>
                        <div className="hero__links">
                            {profile.linkedinUrl && (
                                <a
                                    className="hero__social-link"
                                    href={profile.linkedinUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.1 20.45H3.54V9H7.1v11.45Z" />
                                    </svg>
                                    <span>LinkedIn</span>
                                </a>
                            )}
                            {profile.githubUrl && (
                                <a
                                    className="hero__social-link"
                                    href={profile.githubUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.02c-3.22.7-3.9-1.37-3.9-1.37-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.29-5.27-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18A10.9 10.9 0 0 1 12 6.3c.98 0 1.95.13 2.87.39 2.19-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.08.79 2.18v3.04c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .7Z" />
                                    </svg>
                                    <span>GitHub</span>
                                </a>
                            )}
                            {profile.contactEmail && (
                                <a className="hero__social-link" href={`mailto:${profile.contactEmail}`}>
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
                                    </svg>
                                    <span>Email</span>
                                </a>
                            )}
                            {profile.resumeUrl && (
                                <a
                                    className="hero__social-link hero__resume-link"
                                    href={profile.resumeUrl}
                                    download={`CV-${profile.fullName.trim().replace(/\s+/g, '-') || 'perfil'}.pdf`}
                                    rel="noopener noreferrer"
                                >
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M11 3h2v9.17l3.59-3.58L18 10l-6 6-6-6 1.41-1.41L11 12.17V3Zm-6 16h14v2H5v-2Z" />
                                    </svg>
                                    {lang === 'en' ? 'Download CV (PDF)' : 'Descargar CV (PDF)'}
                                </a>
                            )}
                        </div>
                    </aside>
                    <div className="hero__presentation">
                        <p className="hero__eyebrow">HELLO, I'M</p>
                        <h1>{profile.fullName}</h1>
                        <h2>{profile.headline?.[lang] || profile.headline?.es || ''}</h2>
                        <p className="hero__bio">
                            {profile.bio?.[lang] || profile.bio?.es || ''}
                        </p>
                        {profile.contactEmail && (
                            <button
                                type="button"
                                className="hero__contact-button"
                                onClick={handleContactClick}
                            >
                                {lang === 'en' ? 'Get in touch' : 'Hablemos'}
                                <span aria-hidden="true">→</span>
                            </button>
                        )}
                    </div>

                    <aside className="hero__tech-card" aria-label="Tech Stack">
                        {/* //Barra de scrooll */}
                        <div className="hero__tech-heading">
                            <span>Tech Stack</span>
                            <span className="hero__tech-line" aria-hidden="true" />
                        </div>
                        {projectTechStack.map((category) => (
                            <section className="hero__tech-category" key={category.name}>
                                <h3>{category.name}</h3>
                                <div className="hero__tech-grid">
                                    {category.items.map((technology) => (
                                        <button
                                            type="button"
                                            className={`hero__tech-item ${
                                                normalizeSkill(selectedSkill) === normalizeSkill(technology.name)
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            key={technology.name}
                                            title={technology.name}
                                            aria-pressed={
                                                normalizeSkill(selectedSkill) === normalizeSkill(technology.name)
                                            }
                                            onClick={() => handleTechnologyClick(technology.name)}
                                        >
                                            <img
                                                src={`https://cdn.simpleicons.org/${technology.logo}`}
                                                alt={`${technology.name} logo`}
                                                loading="lazy"
                                            />
                                            <span>{technology.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </aside>


                    
                </div>
            </section>
            {/* Galeria de proyectos*/}
            <section className="gallery" ref={galleryRef}>
              <div className="gallery__header">
                <h2>{lang=== 'en' ? 'Projects' : 'Proyectos'}</h2>
                <div className="gallery__filters">
                    <input
                    type="search"
                    placeholder={lang==='en' ? 'Search project...' : 'Buscar proyecto...'}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    />
                    <CustomDropdown
                    options={skillsOptions}
                    value={selectedSkill}
                    onChange={setSelectedSkill}
                    />
                </div>
              </div>
              {filteredProjects.length === 0? (
                <p>{lang === 'en' ? 'No projects found.' : 'No se encontraron proyectos.'}</p>
              ) : (
                <div
                    className="projects-grid projects-grid--animate"
                    key={normalizeSkill(selectedSkill) || 'all-projects'}
                >
                        {filteredProjects.map((project, index)=>(
                            <ProjectCard
                            key={project.id}
                            project={project}
                            lang={lang}
                            index={index}
                            />
                        ))}
                </div>
              )}
            </section>
            <div
                ref={contactRef}
                className={`contact-anchor${isContactHighlighted ? ' contact-anchor--highlight' : ''}`}
            >
                <ContactForm lang={lang}/>
            </div>
        </main>
    );
};