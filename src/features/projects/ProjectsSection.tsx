import Image from 'next/image';

import line from '@/assets/images/common/line.png';
import { projectCategories } from '@/data/projects';

import { ProjectShowcase } from './ProjectShowcase';

export function ProjectsSection() {
    return (
        <section id="projects">
            <div className="mainprojectsec">
                <div className="projsecheader">
                    <h2 data-aos="fade-down">PROJECTS</h2>
                    <Image src={line} alt="" data-aos="fade-left" />
                </div>
                {projectCategories.map((category, index) => (
                    <ProjectShowcase
                        key={category.id}
                        category={category}
                        isLast={index === projectCategories.length - 1}
                    />
                ))}
            </div>
        </section>
    );
}
