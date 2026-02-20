const Logo = ({ className = "" }: { className?: string }) => (
    <svg
        viewBox="0 0 520 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Digitlyst Logo"
    >
        <defs>
            <linearGradient id="logo-grad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                <stop stop-color="#00C9C8" />
                <stop offset="1" stop-color="#0087A8" />
            </linearGradient>
        </defs>

        {/* ICON */}
        <g transform="translate(20,20)">
            <rect x="20" y="20" width="40" height="40" transform="rotate(45 40 40)" stroke="white" stroke-width="2.5" />
            <circle cx="40" cy="40" r="32" stroke="url(#logo-grad)" stroke-width="2.5" fill="none" stroke-dasharray="120 40" stroke-linecap="round" />
            <circle cx="40" cy="40" r="2.5" fill="white" />
        </g>

        {/* WORDMARK */}
        <text
            x="110"
            y="75"
            className="font-display"
            style={{
                fontSize: '54px',
                letterSpacing: '3px',
                fill: 'white',
                fontWeight: '700'
            }}
        >
            DIGITLYST
        </text>
    </svg>
);

export default Logo;
