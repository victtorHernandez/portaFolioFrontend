export interface TechItem {
    name: string;
    logo: string;
}

export interface TechCategory {
    name: 'Frontend' | 'Backend' | 'Bases de datos' | 'Herramientas';
    items: TechItem[];
}

export const techStack: TechCategory[] = [
    {
        name: 'Frontend',
        items: [
            { name: 'React', logo: 'react' },
            { name: 'TypeScript', logo: 'typescript' },
            { name: 'JavaScript', logo: 'javascript' },
            { name: 'HTML5', logo: 'html5' },
            { name: 'CSS3', logo: 'css' },
        ],
    },
    {
        name: 'Backend',
        items: [
            { name: 'Node.js', logo: 'nodedotjs' },
            { name: 'Express', logo: 'express' },
            { name: 'Java', logo: 'openjdk' },
        ],
    },
    {
        name: 'Bases de datos',
        items: [
            { name: 'PostgreSQL', logo: 'postgresql' },
            { name: 'MariaDB', logo: 'mariadb' },
        ],
    },
    {
        name: 'Herramientas',
        items: [
            { name: 'Git', logo: 'git' },
            { name: 'GitHub', logo: 'github' },
            { name: 'Linux', logo: 'linux' },
        ],
    },
];
