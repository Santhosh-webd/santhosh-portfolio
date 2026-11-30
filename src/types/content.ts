import type { StaticImageData } from 'next/image';

export type NavItem = {
    label: string;
    href: `#${string}`;
};

export type Skill = {
    name: string;
    icon: StaticImageData;
};

export type EducationEntry = {
    period: string;
    course: string;
    institution: string;
};

export type Project = {
    title: string;
    description: string;
    techStack: string;
    liveUrl: string;
    repoUrl: string;
    image: StaticImageData;
};

export type ProjectCategory = {
    id: string;
    heading: string;
    projects: Project[];
    /** Side the image carousel sits on for wide screens. */
    carouselSide: 'left' | 'right';
    showNumber: boolean;
};
