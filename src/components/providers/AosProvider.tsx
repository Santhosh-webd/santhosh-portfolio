'use client';

import { useEffect } from 'react';
import AOS from 'aos';

/** Boots the scroll animations once, after the page has hydrated. */
export function AosProvider() {
    useEffect(() => {
        AOS.init({ duration: 800 });
    }, []);

    return null;
}
