import meatShoppingImage from '@/assets/images/projects/meat-shopping.png';
import gardeningImage from '@/assets/images/projects/gardening.png';
import signageImage from '@/assets/images/projects/signage.png';
import lawFirmDashboardImage from '@/assets/images/projects/law-firm-dashboard.png';
import travelAgencyImage from '@/assets/images/projects/travel-agency.png';
import homeBuildersImage from '@/assets/images/projects/home-builders.png';
import loginSignupImage from '@/assets/images/projects/login-signup.png';
import contactFormImage from '@/assets/images/projects/contact-form.png';
import cricketRegistrationImage from '@/assets/images/projects/cricket-registration.png';
import todoListImage from '@/assets/images/projects/todo-list.png';
import qrCodeImage from '@/assets/images/projects/qr-code.png';
import mernCrudImage from '@/assets/images/projects/mern-crud.png';
import type { ProjectCategory } from '@/types/content';

export const projectCategories: ProjectCategory[] = [
    {
        id: 'frontend',
        heading: 'FRONTEND PROJECTS',
        carouselSide: 'right',
        showNumber: true,
        projects: [
            {
                title: 'Meat Shopping',
                description:
                    'Built a responsive meat shopping website using React, featuring categorized product listings for chicken, mutton, fish, and more. Showcases interactive UI, dynamic product filtering, and cart functionality.',
                techStack: 'ReactJs, API',
                liveUrl: 'https://meatify-shopping.netlify.app/',
                repoUrl: 'https://github.com/Santhosh-webd/Meatify-Shopping',
                image: meatShoppingImage
            },
            {
                title: 'Gardening Business',
                description:
                    'Developed a responsive multi-page website using HTML, CSS, and JavaScript, featuring structured navigation and clean UI design. Demonstrates strong front-end development skills with smooth transitions across pages.',
                techStack: 'HTML5, CSS3',
                liveUrl: 'https://santhosh-webd.github.io/Multi-Page/',
                repoUrl: 'https://github.com/Santhosh-webd/Multi-Page',
                image: gardeningImage
            },
            {
                title: 'Signage Business',
                description:
                    'Designed and developed a responsive single-page website using HTML, CSS, and JavaScript. Showcased smooth scrolling, clean UI, and interactive sections to highlight front-end development skills and creativity.',
                techStack: 'HTML5, CSS3',
                liveUrl: 'https://santhosh-webd.github.io/Single-Page-Project/',
                repoUrl: 'https://github.com/Santhosh-webd/Single-Page-Project',
                image: signageImage
            },
            {
                title: 'Law Firm Dashboard',
                description:
                    'Created a law firm admin dashboard using the Bootstrap and Javascript, enabling dynamic client and case management through full CRUD functionality. Focused on clean UI and efficient data handling.',
                techStack: 'Bootstrap, CSS3, Javascript',
                liveUrl: 'https://santhosh-webd.github.io/Law-Firm-Dashboard/',
                repoUrl: 'https://github.com/Santhosh-webd/Law-Firm-Dashboard',
                image: lawFirmDashboardImage
            },
            {
                title: 'Travel Agency',
                description:
                    'Designed a responsive single-page travel website using WordPress, showcasing destinations, services, and contact details. Focused on smooth navigation and modern layout using customizable themes and plugins.',
                techStack: 'WordPress',
                liveUrl: 'https://santhosh-webd.github.io/Bounty-Travel/',
                repoUrl: 'https://github.com/Santhosh-webd/Bounty-Travel',
                image: travelAgencyImage
            },
            {
                title: 'Home Builders',
                description:
                    'Developed a multi-page construction company website using WordPress, featuring detailed service pages, project galleries, and a contact form. Emphasized user-friendly navigation and responsive design for a professional online presence.',
                techStack: 'WordPress',
                liveUrl: 'https://santhosh-webd.github.io/Buildex/',
                repoUrl: 'https://github.com/Santhosh-webd/Buildex',
                image: homeBuildersImage
            }
        ]
    },
    {
        id: 'backend',
        heading: 'BACKEND PROJECTS',
        carouselSide: 'left',
        showNumber: true,
        projects: [
            {
                title: 'Log in / Sign Up',
                description:
                    'A modern authentication interface built with React and Firebase. It features secure user login and signup functionality, designed for a meat delivery service app with smooth UI transitions and Firebase-backed user management.',
                techStack: 'React, Firebase',
                liveUrl: 'https://meatify-login-signup.netlify.app/',
                repoUrl: 'https://github.com/Santhosh-webd/login-signup',
                image: loginSignupImage
            },
            {
                title: 'Contact Us Backend Project',
                description:
                    'A full-stack contact form built using Node.js, Express, and MongoDB. Users can submit messages through the form, which are stored in a MongoDB database. After submission, all users are redirected to a common thank-you page.',
                techStack: 'Nodejs, Express, MongoDB',
                liveUrl: 'https://contact-us-without-data.onrender.com/',
                repoUrl: 'https://github.com/Santhosh-webd/Contact-Us-Without-Data-',
                image: contactFormImage
            },
            {
                title: 'Cricket Tournament Registration',
                description:
                    'A full-stack web application for managing cricket team registrations, built using Node.js, Express, MongoDB, and EJS. It features team registration forms, data storage, and dynamic display of registered teams.',
                techStack: 'Nodejs, Express, MongoDB',
                liveUrl: 'https://crikit-with-data.onrender.com/',
                repoUrl: 'https://github.com/Santhosh-webd/Crikit-With-Data',
                image: cricketRegistrationImage
            },
            {
                title: 'To-Do-List',
                description:
                    'A real-time task management web application developed using Firebase for backend services along with HTML, CSS, and JavaScript. It showcases Firebase’s capabilities for storing, updating, and syncing tasks instantly across sessions.',
                techStack: 'Firebase, HTML5, CSS3 & Javascript',
                liveUrl: 'https://santhosh-webd.github.io/To-Do-List/',
                repoUrl: 'https://github.com/Santhosh-webd/To-Do-List',
                image: todoListImage
            },
            {
                title: 'QR Code Generator',
                description:
                    'A Node.js and Express-based web application that generates QR codes dynamically from user input. It demonstrates backend processing and integrates QR code generation libraries for instant download or display.',
                techStack: 'Node.js, Express.js & Nodemon',
                liveUrl: 'https://qr-code-3xtn.onrender.com/',
                repoUrl: 'https://github.com/Santhosh-webd/qr-code',
                image: qrCodeImage
            }
        ]
    },
    {
        id: 'mern',
        heading: 'MERN PROJECTS',
        carouselSide: 'right',
        showNumber: false,
        projects: [
            {
                title: 'MERN CRUD',
                description:
                    'A full-stack web application that allows users to create, read, update, and delete book reviews. Built using React, CSS, and JavaScript on the frontend, with Node.js, Express, and MongoDB handling the backend and database operations.',
                techStack: 'React,Express,Nodejs & MongoDB',
                liveUrl: 'https://littlereviewmain.netlify.app',
                repoUrl: 'https://github.com/Santhosh-webd/mern-crud-main',
                image: mernCrudImage
            }
        ]
    }
];
