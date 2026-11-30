import Image from 'next/image';

import line from '@/assets/images/common/line.png';

import { EducationTimeline } from './EducationTimeline';

export function EducationSection() {
    return (
        <section className="maineducationdiv">
            <div className="educationheaddiv">
                <h2 data-aos="fade-down">EDUCATION</h2>
                <Image src={line} alt="" className="educationline" data-aos="fade-right" />
            </div>
            <div className="educationmainchild">
                <div className="subeducationdivides">
                    <EducationTimeline />
                </div>
            </div>
        </section>
    );
}
