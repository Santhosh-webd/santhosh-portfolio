'use client';

import Timeline from '@mui/lab/Timeline';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';

import { education } from '@/data/education';

const dotStyle = {
    backgroundColor: '#252525',
    height: '18px',
    width: '18px',
    border: '3px solid #fff'
};

const connectorStyle = { width: '2.3px', backgroundColor: '#fff' };

export function EducationTimeline() {
    return (
        <Timeline>
            {education.map((entry, index) => (
                <TimelineItem key={entry.course} className={`timelineitem${index + 1}`}>
                    <TimelineSeparator data-aos="zoom-in">
                        <TimelineDot variant="outlined" sx={dotStyle} />
                        <TimelineConnector sx={connectorStyle} />
                    </TimelineSeparator>
                    <TimelineContent sx={{ marginLeft: '20px' }}>
                        <div className={`child${index + 1}`} data-aos="fade-up">
                            <p className="yearofstudy">{entry.period}</p>
                            <h4 className="courseedu">{entry.course}</h4>
                            <p className="wherestudy">{entry.institution}</p>
                        </div>
                    </TimelineContent>
                </TimelineItem>
            ))}
        </Timeline>
    );
}
