import Image from 'next/image';

import github from '@/assets/images/hero/github.png';
import linkedin from '@/assets/images/hero/linkedin.png';
import profile from '@/assets/images/hero/profile.png';
import whatsapp from '@/assets/images/hero/whatsapp.png';
import { siteConfig } from '@/config/site';

const socialLinks = [
    { label: 'GitHub', href: siteConfig.links.github, icon: github },
    { label: 'LinkedIn', href: siteConfig.links.linkedin, icon: linkedin },
    { label: 'WhatsApp', href: siteConfig.links.whatsapp, icon: whatsapp }
];

export function HeroSection() {
    return (
        <section id="home">
            <div className="mainhomediv">
                <div className="leftsideimage">
                    <div className="linkitems">
                        {socialLinks.map(link => (
                            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                                <Image
                                    src={link.icon}
                                    alt={link.label}
                                    sizes="45px"
                                    style={{ width: '100%' }}
                                    data-aos="flip-left"
                                    data-aos-duration="1500"
                                />
                            </a>
                        ))}
                    </div>
                </div>
                <div className="bothmaindiv">
                    <div className="centermaincontentdiv">
                        <div className="mainheadingherosec">
                            <h3 data-aos="fade-down">HI, THERE</h3>
                            <h1 data-aos="zoom-in">I&apos;M SANTHOSH D</h1>
                            <h2 data-aos="fade-left">FULL STACK DEVELOPER</h2>
                            <p data-aos="fade-left">
                                I build modern web experiences through clean code and creative
                                design.
                            </p>
                            <p data-aos="fade-left">
                                I focus on solving problems with clarity, style, and purpose.
                            </p>
                            <p data-aos="fade-left">Let’s bring your next idea to life.</p>
                            <a href={siteConfig.resume.href} download={siteConfig.resume.fileName}>
                                <button
                                    className="downloadbutton"
                                    data-aos="fade-up"
                                    data-aos-anchor-placement="top-bottom"
                                >
                                    DOWNLOAD CV
                                </button>
                            </a>
                        </div>
                    </div>
                    <div className="rightmyimage">
                        <div className="img-box" data-aos="zoom-in">
                            <div className="img-item">
                                <Image
                                    src={profile}
                                    alt="Santhosh D"
                                    sizes="(max-width: 600px) 45vw, 30vw"
                                    loading="eager"
                                    fetchPriority="high"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
