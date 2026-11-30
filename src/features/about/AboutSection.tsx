import Image from 'next/image';

import aboutMe from '@/assets/images/about/about-me.png';
import scribble from '@/assets/images/about/scribble.png';
import line from '@/assets/images/common/line.png';
import { siteConfig } from '@/config/site';

export function AboutSection() {
    return (
        <section id="about">
            <div className="mainaboutussec">
                <div className="leftsidepersonimage">
                    <Image
                        src={aboutMe}
                        alt="About me"
                        sizes="(max-width: 600px) 250px, (max-width: 1024px) 300px, 520px"
                        data-aos="flip-left"
                    />
                </div>
                <div className="righsidemainsec">
                    <div className="aboutusheadingdiv">
                        <h2 data-aos="fade-down">ABOUT ME</h2>
                        <Image src={line} alt="" data-aos="fade-left" />
                    </div>

                    <h3 data-aos="flip-up">FULL STACK DEVELOPER</h3>
                    <p className="aboutusfirstpara" data-aos="zoom-in">
                        Hi, I’m Santhosh — a passionate MERN stack developer with a strong grip on
                        JavaScript, React, Node.js, and MongoDB. I enjoy building clean, responsive,
                        and user-friendly web applications that offer a seamless experience.
                    </p>
                    <p className="aboutussecondpara" data-aos="zoom-in">
                        I’m a quick learner and a team player who’s always eager to explore new
                        technologies. Writing clean, efficient code and constantly improving my
                        skills is what drives me every day.
                    </p>
                    <a href="#contact">
                        <button className="hiremebutton" data-aos="fade-up">
                            HIRE ME
                        </button>
                    </a>
                    <a href={siteConfig.resume.href} target="_blank" rel="noreferrer">
                        <button className="resumebutton" data-aos="fade-up">
                            RESUME
                        </button>
                    </a>
                </div>
                <div className="scrible">
                    <Image src={scribble} alt="" data-aos="flip-right" />
                </div>
            </div>
        </section>
    );
}
