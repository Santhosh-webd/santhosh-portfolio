import Image from 'next/image';

import line from '@/assets/images/common/line.png';
import type { Project } from '@/types/content';

type Props = {
    project: Project;
    heading: string;
    number?: number;
    isActive: boolean;
    /** Side of the row the text sits on; decides the animation direction. */
    side: 'left' | 'right';
};

export function ProjectDetail({ project, heading, number, isActive, side }: Props) {
    const fade = side === 'left' ? 'fade-right' : 'fade-left';
    const flip = side === 'left' ? 'flip-left' : 'flip-right';

    return (
        <div className={isActive ? 'portfolio-detail active' : 'portfolio-detail'}>
            <h2 data-aos={fade}>{heading}</h2>
            <Image src={line} alt="" className="line" data-aos="fade-up" />
            {number !== undefined && (
                <p className="numb" data-aos={flip}>
                    {String(number).padStart(2, '0')}
                </p>
            )}
            <h3 data-aos={fade}>{project.title}</h3>
            <p data-aos={fade}>{project.description}</p>
            <div className="tech">
                <p data-aos={fade}>{project.techStack}</p>
            </div>
            <div className="liveandgitdiv">
                <a data-aos="flip-left" href={project.liveUrl} target="_blank" rel="noreferrer">
                    <button className="liveproject">Live Project</button>
                </a>
                <div className="live-github">
                    <a data-aos="flip-left" href={project.repoUrl} target="_blank" rel="noreferrer">
                        <i className="bx bxl-github" />
                        <span>GitHub Repository</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
