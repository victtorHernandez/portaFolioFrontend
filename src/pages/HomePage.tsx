import {useEffect, useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {portfolioApi} from '../api/portfolioApi';
import { CustomDropdown } from '../components/CustomDropdown';
import { ProjectCard } from '../components/ProjectCard';
import type {Profile, ProfileResponse, Project, ProjectsResponse} from '../types';
import type { AxiosError } from 'axios';
import {ContactForm} from '../components/ContactForm';

export const HomePage = () =>{
    const [profile, setProfile] = useState<Profile | null>(null);
    const [projects, setProjects] = useState<Project[]>([]);
    const [lang, setLang] = useState('es');
    const [search, setSearch] = useState('');
    const [selectedSkill, setSelectedSkill] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);



    useEffect(() =>{
        const fetchPublicData = async () =>{
            try {
                const [profileRes, projectsRes] = await Promise.all([
                    portfolioApi.get<ProfileResponse>('/profile'),
                    portfolioApi.get<ProjectsResponse>('/projects'),
                ]);
                setProfile(profileRes.data.profile ?? null);
                setProjects(projectsRes.data.projects ?? []);
                if(profileRes.data.profile?.languages?.length){
                    setLang(profileRes.data.profile.languages[0]);
                }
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
        const uniqueSkills = Array.from(
            new Set(projects.flatMap((project) => project.skills ?? []))
        ).sort();
        return [
            {value: '', label: lang === 'en' ? 'All skills' : 'Todas las skills'},
            ...uniqueSkills.map((skill) => ({value: skill, label: skill})),
        ];
    }, [projects, lang]);


    const langOptions = useMemo(() =>{
        const languages = profile?.languages?.length ? profile.languages : ['es'];
        return languages.map((code) => ({
            value: code,
            label: code.toUpperCase(),
        }));
    }, [profile]);

    const filteredProjects = useMemo(() =>{
        const q = search.trim().toLowerCase();
        return projects.filter((project) =>{
            const matchesSkills =
                !selectedSkill || project.skills.includes(selectedSkill);
            const title = (project.title?.[lang] || project.title?.es || '').toLowerCase();
            const desc = (project.description?.[lang] || project.description?.es || '').toLowerCase();
            const matchesSearch = !q || title.includes(q) || desc.includes(q);
            return matchesSkills && matchesSearch;
        });
    }, [projects, selectedSkill, search, lang]);

    if(loading) return <main className="container"><p> Cargando portafolio...</p></main>

    if(error || !profile) return <main className="container"><p role="alert">{error || 'sin datos'}</p></main>;

    return (
        <main 
        className="container">
            {/* Barra Superior*/}
            <header className="topbar">
                <span className="topbar__brand">{profile.fullName}</span>
                <div className="topbar__actions">
                    {langOptions.length > 1 && (
                        <CustomDropdown
                        options={langOptions}
                        value={lang}
                        onChange={setLang}
                        />
                    )}
                    <Link to="/login" className="btn-link">
                    Admin
                    </Link>
                </div>
            </header>
            {/* Hero*/}
            <section className="hero">
                {profile.avatarUrl && (
                    <img
                    src={profile.avatarUrl}
                    alt={profile.fullName}
                    className="hero__avatar"
                    />
                )}
                <div>
                    <h1>{profile.fullName}</h1>
                    <h2>{profile.headline?.[lang] || profile.headline?.es || ''}</h2>
                    <p>{profile.bio?.[lang] || profile.bio?.es || ''}</p>
                    <div className="hero__links">
                        {profile.githubUrl && (
                            <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a>
                        )}
                        {profile.linkedinUrl && (
                            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">linkedinUrl</a>
                        )}
                        <a href={`mailto:${profile.contactEmail}`}>{profile.contactEmail}</a>
                    </div>
                </div>
            </section>
            {/* Galeria de proyectos*/}
            <section className="gallery">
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
                <div className="projects-grid">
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
            <ContactForm lang={lang}/>
        </main>
    );
};