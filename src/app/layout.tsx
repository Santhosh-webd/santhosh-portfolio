import type { Metadata, Viewport } from 'next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { AosProvider } from '@/components/providers/AosProvider';
import { env } from '@/config/env';
import { fontVariables } from '@/config/fonts';
import { siteConfig } from '@/config/site';

// Order matters: later files override earlier ones.
import 'boxicons/css/boxicons.min.css';
import '@/styles/base.css';
import '@/styles/navbar.css';
import '@/styles/hero.css';
import '@/styles/about.css';
import '@/styles/education.css';
import '@/styles/skills.css';
import '@/styles/projects.css';
import '@/styles/contact.css';
import '@/styles/footer.css';
import '@/styles/overrides.css';
import 'aos/dist/aos.css';

export const metadata: Metadata = {
    metadataBase: new URL(env.siteUrl),
    title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
    description: siteConfig.description,
    authors: [{ name: siteConfig.author }],
    alternates: { canonical: '/' },
    openGraph: {
        type: 'website',
        url: '/',
        title: siteConfig.name,
        siteName: siteConfig.name,
        description: siteConfig.description
    }
};

export const viewport: Viewport = {
    themeColor: '#2A0F17'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={fontVariables} data-scroll-behavior="smooth">
            <body>
                <AppRouterCacheProvider>
                    <AosProvider />
                    <Navbar />
                    <main>{children}</main>
                    <Footer />
                </AppRouterCacheProvider>
            </body>
        </html>
    );
}
