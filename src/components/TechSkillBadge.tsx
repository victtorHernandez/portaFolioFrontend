import { useState } from 'react';
import { getTechLogo } from '../config/techStack';
import '../styles/components/TechSkillBadge.css';

interface TechSkillBadgeProps {
    skill: string;
    className?: string;
}

export const TechSkillBadge = ({ skill, className = '' }: TechSkillBadgeProps) => {
    const [logoFailed, setLogoFailed] = useState(false);
    const logo = getTechLogo(skill);

    return (
        <li className={`tech-skill-badge ${className}`.trim()}>
            <span className="tech-skill-badge__icon" aria-hidden="true">
                {logoFailed ? (
                    skill.trim().slice(0, 1).toUpperCase()
                ) : (
                    <img
                        src={`https://cdn.simpleicons.org/${logo}`}
                        alt=""
                        loading="lazy"
                        onError={() => setLogoFailed(true)}
                    />
                )}
            </span>
            <span>{skill}</span>
        </li>
    );
};
