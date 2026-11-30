import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
    return (
        <div className="status-page">
            <h1>404</h1>
            <p>The page you are looking for does not exist.</p>
            <Link href="/">Back to home</Link>
        </div>
    );
}
