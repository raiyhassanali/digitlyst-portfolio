const HeroIllustration = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" className={`illustration-glow ${className}`}>
    <g stroke="hsl(187 94% 43%)" strokeWidth="2" fill="none">
      {/* Main cube wireframe */}
      <rect x="180" y="180" width="200" height="200" rx="4" transform="rotate(45 280 280)" opacity="0.7">
        <animateTransform attributeName="transform" type="rotate" from="45 280 280" to="50 280 280" dur="8s" repeatCount="indefinite" values="45 280 280;50 280 280;45 280 280" keyTimes="0;0.5;1" />
      </rect>
      
      {/* Orbiting circle */}
      <circle cx="300" cy="300" r="120" strokeDasharray="8 12" opacity="0.4">
        <animateTransform attributeName="transform" type="rotate" from="0 300 300" to="360 300 300" dur="20s" repeatCount="indefinite" />
      </circle>
      
      {/* Inner elements */}
      <circle cx="300" cy="300" r="60" opacity="0.6" />
      <circle cx="300" cy="300" r="8" fill="hsl(187 94% 43%)" opacity="0.5" />
      
      {/* Data nodes */}
      <circle cx="180" cy="200" r="6" fill="hsl(187 94% 43%)" opacity="0.6" />
      <circle cx="420" cy="200" r="6" fill="hsl(187 94% 43%)" opacity="0.6" />
      <circle cx="420" cy="400" r="6" fill="hsl(187 94% 43%)" opacity="0.6" />
      <circle cx="180" cy="400" r="6" fill="hsl(187 94% 43%)" opacity="0.6" />
      
      {/* Connection lines */}
      <line x1="186" y1="200" x2="294" y2="300" strokeDasharray="4 8" opacity="0.3" />
      <line x1="414" y1="200" x2="306" y2="300" strokeDasharray="4 8" opacity="0.3" />
      <line x1="414" y1="400" x2="306" y2="300" strokeDasharray="4 8" opacity="0.3" />
      <line x1="186" y1="400" x2="294" y2="300" strokeDasharray="4 8" opacity="0.3" />
      
      {/* Outer wireframe sphere segments */}
      <ellipse cx="300" cy="300" rx="180" ry="60" strokeDasharray="6 10" opacity="0.2" transform="rotate(30 300 300)" />
      <ellipse cx="300" cy="300" rx="180" ry="60" strokeDasharray="6 10" opacity="0.2" transform="rotate(-30 300 300)" />
      <ellipse cx="300" cy="300" rx="180" ry="60" strokeDasharray="6 10" opacity="0.2" transform="rotate(90 300 300)" />
      
      {/* Floating small squares */}
      <rect x="140" y="140" width="30" height="30" rx="2" opacity="0.3" transform="rotate(20 155 155)">
        <animateTransform attributeName="transform" type="rotate" values="20 155 155;25 155 155;20 155 155" dur="6s" repeatCount="indefinite" />
      </rect>
      <rect x="430" y="120" width="24" height="24" rx="2" opacity="0.25" transform="rotate(-15 442 132)">
        <animateTransform attributeName="transform" type="rotate" values="-15 442 132;-10 442 132;-15 442 132" dur="7s" repeatCount="indefinite" />
      </rect>
      <rect x="440" y="430" width="20" height="20" rx="2" opacity="0.2" transform="rotate(10 450 440)">
        <animateTransform attributeName="transform" type="rotate" values="10 450 440;15 450 440;10 450 440" dur="5s" repeatCount="indefinite" />
      </rect>
    </g>
  </svg>
);

export default HeroIllustration;
