import Image from 'next/image';

import line from '@/assets/images/common/line.png';
import contactImage from '@/assets/images/contact/contact.png';
import { siteConfig } from '@/config/site';

import { ContactForm } from './ContactForm';

export function ContactSection() {
    return (
        <section id="contact">
            <div className="maincontactsec">
                <div className="headercontactsec">
                    <h2 data-aos="fade-down">
                        CONTACT <span>ME</span>
                    </h2>
                    <Image src={line} alt="" data-aos="fade-left" />
                    <p data-aos="fade-up">
                        Feel free to drop me an email at{' '}
                        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                    </p>
                </div>
                <div className="contactdetailsmainsec">
                    <div className="formmaindiv">
                        <ContactForm />
                    </div>
                    <div className="sideimgdiv">
                        <Image src={contactImage} alt="Contact illustration" sizes="40vw" />
                    </div>
                </div>
            </div>
        </section>
    );
}
