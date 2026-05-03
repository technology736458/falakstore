import { useEffect, useRef } from 'react';

export default function CosmicBg() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;

    // Stars
    for (let i = 0; i < 80; i++) {
      const star = document.createElement('div');
      star.classList.add('star');
      const size = Math.random() * 2.5 + 0.5;
      star.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        --duration: ${Math.random() * 3 + 2}s;
        animation-delay: ${Math.random() * 4}s;
        opacity: ${Math.random() * 0.4 + 0.1};
      `;
      bg.appendChild(star);
    }

    // Orbital rings
    const rings = [
      { size: 300, top: '20%', left: '10%', dur: '25s' },
      { size: 500, top: '60%', left: '70%', dur: '35s' },
      { size: 200, top: '80%', left: '20%', dur: '20s' },
      { size: 400, top: '10%', left: '80%', dur: '40s' },
    ];

    rings.forEach(({ size, top, left, dur }) => {
      const el = document.createElement('div');
      el.classList.add('orbit-ring-bg');
      el.style.cssText = `
        width: ${size}px; height: ${size}px;
        top: ${top}; left: ${left};
        animation-duration: ${dur};
        transform-origin: ${size / 2}px ${size / 2}px;
      `;
      bg.appendChild(el);
    });

    return () => {
      bg.innerHTML = '';
    };
  }, []);

  return <div className="cosmic-bg" ref={bgRef} />;
}
