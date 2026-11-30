import Image from 'next/image';

import line from '@/assets/images/common/line.png';
import { skills } from '@/data/skills';

export function SkillsSection() {
    return (
        <section id="skills">
            <div className="mainskillssec">
                <div className="skillsheadersec">
                    <h2 data-aos="fade-down">SKILLS</h2>
                    <Image src={line} alt="" data-aos="fade-left" />
                </div>
                <div className="skillsmainchildsec">
                    {skills.map(skill => (
                        <div key={skill.name} className="skillsubchild" data-aos="zoom-in">
                            <div className="childskills">
                                <Image src={skill.icon} alt="" sizes="96px" />
                                <h4>{skill.name}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
