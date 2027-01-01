import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { isGifUrl } from '../helpers/isGifUrl';
import { useTheme } from '../hooks/useTheme';
import type { Project } from '../types';
import { VideoBackground } from './VideoBackground';
import '../styles/components/ProjectCarousel.css';

interface ProjectCarouselProps {
    projects: Project[];
    lang: string;
    search: string;
    animationTrigger?: number;
    videoUrl?: string;
    lightBackgroundVideoUrl?: string;
    darkBackgroundVideoUrl?: string;
}

export const ProjectCarousel = ({
    projects,
    lang,
    search,
    animationTrigger = 0,
    videoUrl,
    lightBackgroundVideoUrl,
    darkBackgroundVideoUrl,
}: ProjectCarouselProps) => {
    const { theme } = useTheme();
    const backgroundVideoUrl =
        theme === 'dark'
            ? darkBackgroundVideoUrl ?? lightBackgroundVideoUrl
            : lightBackgroundVideoUrl ?? darkBackgroundVideoUrl;
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const directionRef = useRef(1);
    const fallbackOffsetRef = useRef(0);
    const dragRef = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [isSearchPaused, setIsSearchPaused] = useState(false);
    const [columns, setColumns] = useState(3);
    const [searchAnimationKey, setSearchAnimationKey] = useState(0);
    const [searchAnimationActive, setSearchAnimationActive] = useState(false);
    const previousSearchRef = useRef(search);
    const previousAnimationTriggerRef = useRef(animationTrigger);

    const getAnimationThreshold = () =>
        window.innerWidth <= 767 ? 1 : 7;
    const autoMotionActive =
        projects.length >= getAnimationThreshold();
    const canAnimate = autoMotionActive;

    useEffect(() => {
        const updateColumns = () => {
            if (window.innerWidth <= 767) setColumns(1);
            else setColumns(3);
        };

        updateColumns();
        window.addEventListener('resize', updateColumns);
        return () => window.removeEventListener('resize', updateColumns);
    }, [projects.length]);

    useEffect(() => {
        const measure = () => {
            const viewport = viewportRef.current;
            const track = trackRef.current;
            if (!viewport || !track) return;
            directionRef.current = 1;
            fallbackOffsetRef.current = 0;
            track.style.transform = 'translateX(0)';
        };

        measure();
        window.addEventListener('resize', measure);
        return () => window.removeEventListener('resize', measure);
    }, [projects]);

    useEffect(() => {
        const searchChanged = previousSearchRef.current !== search;
        const triggerChanged =
            previousAnimationTriggerRef.current !== animationTrigger;
        previousSearchRef.current = search;
        previousAnimationTriggerRef.current = animationTrigger;
        if (!searchChanged && !triggerChanged) return;

        setIsSearchPaused(true);
        setSearchAnimationKey((current) => current + 1);
        setSearchAnimationActive(true);
        const timer = window.setTimeout(() => setIsSearchPaused(false), 1200);
        const animationTimer = window.setTimeout(() => setSearchAnimationActive(false), 1400);
        return () => {
            window.clearTimeout(timer);
            window.clearTimeout(animationTimer);
        };
    }, [search, animationTrigger]);

    useEffect(() => {
        const viewport = viewportRef.current;
        if (!viewport || !autoMotionActive || isSearchPaused || isDragging) return;

        const speed = 36;
        let previousTime = performance.now();

        const animate = () => {
            const time = performance.now();
            const delta = Math.min(32, time - previousTime);
            previousTime = time;
            const maxScroll = viewport.scrollWidth - viewport.clientWidth;
            if (maxScroll > 0) {
                viewport.scrollLeft += (speed * delta * directionRef.current) / 1000;
                if (viewport.scrollLeft >= maxScroll) {
                    viewport.scrollLeft = maxScroll;
                    directionRef.current = -1;
                } else if (viewport.scrollLeft <= 0) {
                    viewport.scrollLeft = 0;
                    directionRef.current = 1;
                }
            } else {
                const fallbackRange = Math.min(96, viewport.clientWidth * 0.08);
                fallbackOffsetRef.current +=
                    (speed * delta * directionRef.current) / 1000;
                if (fallbackOffsetRef.current >= fallbackRange) {
                    fallbackOffsetRef.current = fallbackRange;
                    directionRef.current = -1;
                } else if (fallbackOffsetRef.current <= 0) {
                    fallbackOffsetRef.current = 0;
                    directionRef.current = 1;
                }
                trackRef.current?.style.setProperty(
                    'transform',
                    `translateX(${-fallbackOffsetRef.current}px)`,
                );
            }
        };

        animate();
        const interval = window.setInterval(animate, 16);
        return () => window.clearInterval(interval);
    }, [autoMotionActive, isSearchPaused, isDragging]);

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
        const viewport = viewportRef.current;
        if (!viewport || !canAnimate) return;
        dragRef.current = {
            active: true,
            moved: false,
            startX: event.clientX,
            startScroll: viewport.scrollLeft,
        };
    };

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        const viewport = viewportRef.current;
        if (!viewport || !dragRef.current.active) return;
        const delta = event.clientX - dragRef.current.startX;
        if (Math.abs(delta) > 4) {
            dragRef.current.moved = true;
            setIsDragging(true);
        }
        if (dragRef.current.moved && !viewport.hasPointerCapture(event.pointerId)) {
            viewport.setPointerCapture(event.pointerId);
        }
        const maxScroll = viewport.scrollWidth - viewport.clientWidth;
        viewport.scrollLeft = Math.min(
            maxScroll,
            Math.max(0, dragRef.current.startScroll - delta),
        );
    };

    const stopDragging = (event: PointerEvent<HTMLDivElement>) => {
        const viewport = viewportRef.current;
        if (!viewport || !dragRef.current.active) return;
        dragRef.current.active = false;
        setIsDragging(false);
        if (viewport.hasPointerCapture(event.pointerId)) {
            viewport.releasePointerCapture(event.pointerId);
        }
    };

    const renderCard = (project: Project, duplicateKey: string, cardIndex: number) => {
        const title = project.title?.[lang] || project.title?.es || project.slug;
        const description =
            project.shortDescription?.[lang] ||
            project.shortDescription?.es ||
            project.description?.[lang] ||
            project.description?.es ||
            '';
        const presentation = videoUrl ?? project.presentationVideoUrl;
        const isGif = Boolean(presentation && isGifUrl(presentation));
        const skillCount = (project.skills ?? []).length;
        const contentLoad =
            title.length + description.length + skillCount * 35;
        const mediaSize =
            contentLoad <= 90
                ? 'project-carousel__card--media-large'
                : contentLoad <= 180
                    ? 'project-carousel__card--media-medium'
                    : 'project-carousel__card--media-compact';

        return (
            <article
                className={`project-carousel__card ${mediaSize} ${
                    searchAnimationActive ? 'project-carousel__card--search' : ''
                } ${
                    projects.length > 1 ? 'project-carousel__card--distribution' : ''
                }`}
                style={{ '--search-card-index': cardIndex } as CSSProperties}
                key={`${project.id}-${duplicateKey}`}
            >
                <Link
                    to={`/project/${project.slug}`}
                    className="project-carousel__link"
                    onClick={(event) => {
                        if (dragRef.current.moved) event.preventDefault();
                    }}
                >
                    <div className="project-carousel__media">
                        <img
                            className={`project-carousel__cover ${
                                !presentation ? 'project-carousel__cover--only' : ''
                            }`}
                            src={project.coverImageUrl}
                            alt={title}
                        />
                        {presentation && isGif ? (
                            <img
                                className="project-carousel__presentation"
                                src={presentation}
                                alt=""
                                aria-hidden="true"
                            />
                        ) : presentation ? (
                            <div className="project-carousel__presentation">
                                <VideoBackground
                                    src={presentation}
                                    overlay={0}
                                    position="center"
                                    enabled
                                    fullWidth={false}
                                />
                            </div>
                        ) : null}
                    </div>
                    <div className="project-carousel__body">
                        <h3>{title}</h3>
                        {description && <p>{description}</p>}
                        <ul>
                            {(project.skills ?? []).map((skill) => (
                                <li key={skill}>{skill}</li>
                            ))}
                        </ul>
                    </div>
                </Link>
            </article>
        );
    };

    const groupSize = columns * 2;
    const projectGroups = Array.from(
        { length: Math.ceil(projects.length / groupSize) },
        (_, index) => projects.slice(index * groupSize, (index + 1) * groupSize),
    );

    return (
        <div className="project-carousel">
            {backgroundVideoUrl && (
                <div className="project-carousel__background">
                    <VideoBackground
                        src={backgroundVideoUrl}
                        overlay={0.35}
                        position="center"
                        enabled
                        fullWidth={false}
                    />
                </div>
            )}
            <div
                ref={viewportRef}
                className={`project-carousel__viewport ${
                    isDragging ? 'project-carousel--dragging' : ''
                } ${canAnimate ? '' : 'project-carousel--manual-disabled'}`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={stopDragging}
                onPointerCancel={stopDragging}
            >
                <div
                    ref={trackRef}
                    className={`project-carousel__track ${
                        projects.length === 1 ? 'project-carousel__track--single' : ''
                    }`}
                    style={{
                        '--carousel-pages': projectGroups.length,
                        width: `${Math.max(1, projectGroups.length) * 100}vw`,
                    } as CSSProperties}
                >
                    {projects.length === 0 ? (
                        <p className="project-carousel__empty">
                            {lang === 'en' ? 'No projects found.' : 'No se encontraron proyectos.'}
                        </p>
                    ) : projectGroups.map((group, groupIndex) => (
                        <div
                            className="project-carousel__set"
                            key={`search-${searchAnimationKey}-group-${groupIndex}`}
                            style={{ '--carousel-columns': columns } as CSSProperties}
                        >
                            {group.map((project, cardIndex) =>
                                renderCard(project, `group-${groupIndex}`, cardIndex),
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
