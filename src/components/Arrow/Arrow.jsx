import './Arrow.scss';

// Two arrows in a small window: on hover one leaves and the other takes its place.
export function Arrow() {
    return (
        <span className="arrow" aria-hidden="true">
            {[1, 2].map((i) => (
                <svg key={i} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
            ))}
        </span>
    );
}
