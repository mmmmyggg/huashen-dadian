import { useEffect, useRef } from 'react';

// 凡人修仙传 · 竹叶飘落
export function BambooLeaves() {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const container = document.createElement('div');
    container.className = 'fixed inset-0 z-[3] pointer-events-none';
    container.id = 'bamboo-leaves';
    document.body.appendChild(container);

    const spawn = () => {
      const leaf = document.createElement('div');
      const startX = Math.random() * 100;
      const driftX = 40 + Math.random() * 120;
      const rotation = 360 + Math.random() * 720;
      const duration = 5 + Math.random() * 10;
      const size = 6 + Math.random() * 14;

      leaf.style.cssText = `
        position: absolute;
        left: ${startX}%;
        top: -20px;
        width: ${size}px;
        height: ${size * 0.7}px;
        opacity: 0;
        animation: none;
        transition: all ${duration}s linear;
      `;

      leaf.innerHTML = `
        <svg width="${size}" height="${size * 0.7}" viewBox="0 0 20 14">
          <ellipse cx="10" cy="7" rx="10" ry="3"
            fill="rgba(107,155,107,${0.2 + Math.random() * 0.25})"
            transform="rotate(${Math.random() * 60 - 30}, 10, 7)"/>
          <line x1="6" y1="7" x2="14" y2="7" stroke="rgba(107,155,107,0.15)" stroke-width="0.5"/>
        </svg>`;
      container.appendChild(leaf);

      // 用 JS 驱动动画
      const startTime = performance.now();
      const anim = (now: number) => {
        const progress = (now - startTime) / (duration * 1000);
        if (progress >= 1) {
          leaf.remove();
          return;
        }
        const y = progress * 105; // vh
        const x = driftX * (progress - 0.5) * 0.01;
        const rot = rotation * progress;
        const alpha = progress < 0.1 ? progress * 5 : progress > 0.9 ? (1 - progress) * 5 : 0.5;
        leaf.style.transform = `translateY(${y}vh) translateX(${x}px) rotate(${rot}deg)`;
        leaf.style.opacity = String(alpha);
        requestAnimationFrame(anim);
      };
      requestAnimationFrame(anim);
    };

    for (let i = 0; i < 10; i++) setTimeout(spawn, i * 500);
    intervalRef.current = setInterval(spawn, 2500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      container.remove();
    };
  }, []);

  return null;
}
