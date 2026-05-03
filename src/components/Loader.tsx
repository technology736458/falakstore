import { useEffect, useState } from 'react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`falak-loader ${hidden ? 'hidden' : ''}`}>
      <div className="loader-logo">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <ellipse cx="30" cy="30" rx="28" ry="11" stroke="url(#lg1)" strokeWidth="1.5" fill="none" transform="rotate(-25 30 30)" />
          <circle cx="30" cy="30" r="14" fill="url(#rg1)" />
          <circle cx="30" cy="30" r="6" fill="none" stroke="white" strokeWidth="1.5" opacity="0.6" />
          <circle r="4" fill="#00D4FF" opacity="0.9">
            <animateMotion dur="3s" repeatCount="indefinite">
              <mpath href="#op1" />
            </animateMotion>
          </circle>
          <path id="op1" d="M30,30 m-28,0 a28,11 0 1,1 56,0 a28,11 0 1,1 -56,0" fill="none" transform="rotate(-25 30 30)" />
          <defs>
            <linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6C3FF5" />
              <stop offset="100%" stopColor="#00D4FF" />
            </linearGradient>
            <radialGradient id="rg1" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#9B6FF5" />
              <stop offset="60%" stopColor="#4A1FB8" />
              <stop offset="100%" stopColor="#0D0528" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      <div className="loader-bar">
        <div className="loader-progress" />
      </div>
      <p className="loader-text">فلك ستور — جارٍ التحميل...</p>
    </div>
  );
}
