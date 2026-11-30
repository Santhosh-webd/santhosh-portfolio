import Image from 'next/image';

import type { Project } from '@/types/content';

type Props = {
    projects: Project[];
    activeIndex: number;
    onChange: (index: number) => void;
    side: 'left' | 'right';
};

export function ProjectCarousel({ projects, activeIndex, onChange, side }: Props) {
    const isLeft = side === 'left';
    const flip = isLeft ? 'flip-right' : 'flip-left';

    // The arrow buttons keep a constant className: AOS adds its own classes to these
    // elements, and a changing className would make React wipe them.
    return (
        <div className={isLeft ? 'portfolio-box backend-carousel-box' : 'portfolio-box'}>
            <div className={isLeft ? 'portfolio-carousel backend-carousel' : 'portfolio-carousel'}>
                <div
                    className="img-slide"
                    style={{ transform: `translateX(${activeIndex * -100}%)` }}
                >
                    {projects.map(project => (
                        <div className="img-item" key={project.title}>
                            <Image
                                src={project.image}
                                alt={`${project.title} screenshot`}
                                sizes="(max-width: 768px) 100vw, 50vw"
                                data-aos={flip}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div className={isLeft ? 'navigation backend-navigation' : 'navigation'}>
                <button
                    type="button"
                    className="arrow-left"
                    data-aos={flip}
                    onClick={() => onChange(activeIndex - 1)}
                    disabled={activeIndex === 0}
                    aria-label="Previous project"
                >
                    <i className="bx bx-chevron-left" />
                </button>
                <button
                    type="button"
                    className="arrow-right"
                    data-aos={flip}
                    onClick={() => onChange(activeIndex + 1)}
                    disabled={activeIndex === projects.length - 1}
                    aria-label="Next project"
                >
                    <i className="bx bx-chevron-right" />
                </button>
            </div>
        </div>
    );
}
