import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useTheme } from '../hooks/useTheme';

interface VideoBackgroundProps {
    src: string;
    darkSrc?: string;
    overlay?: number;
    overlayColor?: string;
    position?: CSSProperties['objectPosition'];
    poster?: string;
    darkPoster?: string;
    enabled?: boolean;
}

export const VideoBackground = ({
    src,
    darkSrc,
    overlay = 0.4,
    overlayColor = '#000000',
    position = 'center',
    poster,
    darkPoster,
    enabled = true,
}: VideoBackgroundProps) => {
    const { theme } = useTheme();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [failedSrc, setFailedSrc] = useState<string | null>(null);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);

        mediaQuery.addEventListener('change', handleChange);
        handleChange();

        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    const activeSrc = theme === 'dark' && darkSrc ? darkSrc : src;
    const activePoster = theme === 'dark' && darkPoster ? darkPoster : poster;

    const attemptPlay = () => {
        const video = videoRef.current;
        if (!video || document.hidden) return;

        video.muted = true;
        void video.play().catch(() => {
            // A transient autoplay rejection is retried by loaded/canplay/visibility events.
        });
    };

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        video.muted = true;
        video.load();
        attemptPlay();
    }, [activeSrc]);

    useEffect(() => {
        const handleVisibilityChange = () => {
            if (!document.hidden) {
                attemptPlay();
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, [activeSrc]);

    if (!enabled || !activeSrc) {
        return null;
    }

    const overlayOpacity = Math.min(1, Math.max(0, overlay));

    if (prefersReducedMotion || failedSrc === activeSrc) {
        if (!activePoster) {
            return null;
        }

        return (
            <div
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                    backgroundImage: `url("${activePoster}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: position,
                    pointerEvents: 'none',
                    overflow: 'hidden',
                }}
            >
                {overlayOpacity > 0 && (
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundColor: overlayColor,
                            opacity: overlayOpacity,
                        }}
                    />
                )}
            </div>
        );
    }

    return (
        <div
            aria-hidden="true"
            style={{
                position: 'absolute',
                inset: 0,
                zIndex: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
            }}
        >
            <video
                key={activeSrc}
                ref={videoRef}
                {...{ 'webkit-playsinline': 'true' }}
                autoPlay
                muted
                loop
                playsInline
                poster={activePoster}
                preload="auto"
                aria-hidden="true"
                src={activeSrc}
                disablePictureInPicture
                onLoadedData={attemptPlay}
                onCanPlay={() => {
                    attemptPlay();
                }}
                onPlaying={() => {
                    if (failedSrc === activeSrc) {
                        setFailedSrc(null);
                    }
                }}
                onPause={() => {
                    if (!document.hidden) {
                        attemptPlay();
                    }
                }}
                onError={() => setFailedSrc(activeSrc)}
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'block',
                    objectFit: 'cover',
                    objectPosition: position,
                }}
            />
            {overlayOpacity > 0 && (
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundColor: overlayColor,
                        opacity: overlayOpacity,
                        pointerEvents: 'none',
                    }}
                />
            )}
        </div>
    );
};
