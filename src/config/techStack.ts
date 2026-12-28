export interface TechItem {
    name: string;
    logo: string;
}

export interface TechCategory {
    name: 'Frontend' | 'Backend' | 'Bases de datos' | 'Herramientas';
    items: TechItem[];
}

const logoAliases: Record<string, string> = {
    'node.js': 'nodedotjs',
    'html5': 'html5',
    'css3': 'css',
    'next.js': 'nextdotjs',
    'nestjs': 'nestjs',
    'vue.js': 'vuedotjs',
    'vue': 'vuedotjs',
    'angular': 'angular',
    'svelte': 'svelte',
    'tailwind css': 'tailwindcss',
    'spring boot': 'springboot',
    'mongodb': 'mongodb',
    'mysql': 'mysql',
    'redis': 'redis',
    'docker': 'docker',
    'kubernetes': 'kubernetes',
    'figma': 'figma',
    'aws': 'amazonwebservices',
    'postgresql': 'postgresql',
};


const categoryKeywords: Record<TechCategory['name'], string[]> = {
    Frontend: [
        'react', 'typescript', 'javascript', 'html', 'css', 'tailwind',
        'vue', 'angular', 'svelte', 'next', 'redux', 'bootstrap',
    ],
    Backend: [
        'node', 'express', 'java', 'python', 'django', 'flask', 'spring',
        'nest', 'php', 'laravel', 'dotnet', 'c#', 'go', 'rust',
    ],
    'Bases de datos': [
        'postgres', 'postgresql', 'mysql', 'maria', 'mongodb', 'redis',
        'sqlite', 'oracle', 'sql',
    ],
    Herramientas: [
        'git', 'github', 'linux', 'docker', 'kubernetes', 'aws', 'azure',
        'figma', 'vite', 'webpack', 'npm', 'postman', 'jira',
    ],
};

const normalizeSkill = (skill: string) =>
    skill
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

const normalizeLogo = (skill: string) =>
    normalizeSkill(skill)
        .replace(/\.js$/g, 'dotjs')
        .replace(/[^a-z0-9]/g, '');

export const getTechCategory = (skill: string): TechCategory['name'] => {
    const normalized = normalizeSkill(skill);

    for (const category of Object.keys(categoryKeywords) as TechCategory['name'][]) {
        if (categoryKeywords[category].some((keyword) => normalized.includes(keyword))) {
            return category;
        }
    }

    return 'Herramientas';
};

export const getTechLogo = (skill: string): string =>
    logoAliases[normalizeSkill(skill)] ?? normalizeLogo(skill);

export const buildProjectTechStack = (projectSkills: string[][]): TechCategory[] => {
    const result = techStack.map((category) => ({
        name: category.name,
        items: [...category.items],
    }));

    const knownNames = new Map<string, TechItem>();

    result.forEach((category) => {
        category.items.forEach((item) => {
            knownNames.set(normalizeSkill(item.name), item);
        });
    });

    const uniqueProjectSkills = new Map<string, string>();
    projectSkills.flat().forEach((skill) => {
        const normalized = normalizeSkill(skill);
        if (normalized && !uniqueProjectSkills.has(normalized)) {
            uniqueProjectSkills.set(normalized, skill.trim());
        }
    });

    uniqueProjectSkills.forEach((skill, normalized) => {
        if (knownNames.has(normalized)) return;

        const category = result.find((item) => item.name === getTechCategory(skill));
        if (!category) return;

        const techItem: TechItem = {
            name: skill,
            logo: getTechLogo(skill),
        };

        category.items.push(techItem);
        knownNames.set(normalized, techItem);
    });

    return result;
};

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
