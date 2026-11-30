'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { FaBars, FaTimes } from 'react-icons/fa';

import logo from '@/assets/images/brand/logo.png';
import { navItems } from '@/data/navigation';

export function Navbar() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Lock page scrolling only while the mobile sidebar is open.
    useEffect(() => {
        if (!isSidebarOpen) return;

        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = '';
        };
    }, [isSidebarOpen]);

    const closeSidebar = () => setIsSidebarOpen(false);

    return (
        <>
            <nav className="mainheader">
                <div className="logoimgdiv">
                    <Image src={logo} alt="Santhosh logo" className="logo" loading="eager" />
                </div>

                <ul className={isSidebarOpen ? 'navlinks sidebar-open' : 'navlinks'}>
                    <li className="close-icon">
                        <button
                            type="button"
                            className="icon-button"
                            onClick={closeSidebar}
                            aria-label="Close menu"
                        >
                            <FaTimes size={30} />
                        </button>
                    </li>
                    {navItems.map(item => (
                        <li key={item.href}>
                            <a href={item.href} onClick={closeSidebar}>
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>

                <button
                    type="button"
                    className="mobile-menu-icon icon-button"
                    onClick={() => setIsSidebarOpen(true)}
                    aria-label="Open menu"
                    aria-expanded={isSidebarOpen}
                >
                    <FaBars size={30} color="#FAF4F5" />
                </button>
            </nav>

            {isSidebarOpen && <div className="backdrop" onClick={closeSidebar} />}
        </>
    );
}
