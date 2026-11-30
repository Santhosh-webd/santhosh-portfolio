'use client';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
    return (
        <div className="status-page">
            <h1>Something went wrong</h1>
            <p>Please try again.</p>
            <button type="button" onClick={reset}>
                Retry
            </button>
        </div>
    );
}
