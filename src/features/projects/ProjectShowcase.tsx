'use client';

import { useState } from 'react';

import type { ProjectCategory } from '@/types/content';

import { ProjectCarousel } from './ProjectCarousel';
import { ProjectDetail } from './ProjectDetail';

type Props = {
    category: ProjectCategory;
    isLast: boolean;
};

/** One category row: the project description and its image carousel, kept in sync. */
export function ProjectShowcase({ category, isLast }: Props) {
    const [activeIndex, setActiveIndex] = useState(0);
    const { projects, carouselSide, heading, showNumber } = category;
    const isCarouselLeft = carouselSide === 'left';

    const details = (
        <div
            className={
                isCarouselLeft ? 'portfolio-box backend-box backend-detail' : 'portfolio-box'
            }
        >
            {projects.map((project, index) => (
                <ProjectDetail
                    key={project.title}
                    project={project}
                    heading={heading}
                    number={showNumber ? index + 1 : undefined}
                    isActive={index === activeIndex}
                    side={isCarouselLeft ? 'right' : 'left'}
                />
            ))}
        </div>
    );

    const carousel = (
        <ProjectCarousel
            projects={projects}
            activeIndex={activeIndex}
            onChange={setActiveIndex}
            side={carouselSide}
        />
    );

    return (
        <div className={isLast ? 'portfolio-container final-container' : 'portfolio-container'}>
            {isCarouselLeft ? carousel : details}
            {isCarouselLeft ? details : carousel}
        </div>
    );
}
