import { useEffect, useRef } from 'react';

// 凡人修仙传 · 青竹蜂云剑 — 七十二口飞剑系统
interface Sword {
  id: number;
  x: number;
  y: number;
  speed: number;
  delay: number;
  size: number;
  opacity: number;
}

export function FlyingSwords() {
  const swordsRef = useRef<Sword[]>([]);
  const animRef = useRef<number>(0);

  useEffect(() => {
    // 初始化 72 口飞剑（致敬韩立）
    swordsRef.current = Array.from({ length: 72 }, (_, i) => ({
      id: i,
      x: -100 - Math.random() * 300,
      y: 5 + Math.random() * 90,
      speed: 2 + Math.random() * 6,
      delay: Math.random() * 15000,
      size: 8 + Math.random() * 18,
      opacity: 0.15 + Math.random() * 0.35,
    }));

    const container = document.createElement('div');
    container.className = 'fixed inset-0 z-[3] pointer-events-none';
    container.id = 'flying-swords';
    document.body.appendChild(container);

    let startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const html = swordsRef.current
        .filter((s) => elapsed > s.delay)
        .map((s) => {
          const progress = ((elapsed - s.delay) * s.speed) % (window.innerWidth + 400);
          const x = progress - 100;
          const y = s.y + Math.sin((progress + s.id * 37) * 0.003) * 40;
          const fadeIn = Math.min(1, progress / 100);
          const fadeOut = progress > window.innerWidth + 100 ? 0 : 1;
          const alpha = s.opacity * fadeIn * fadeOut;

          return `
            <div style="
              position:absolute;
              left:${x}px; top:${y}%;
              transform:rotate(${Math.sin(progress * 0.01 + s.id) * 10}deg);
              opacity:${alpha};
              transition:opacity 0.5s;
            ">
              <svg width="${s.size}" height="${s.size * 3}" viewBox="0 0 12 36">
                <defs>
                  <linearGradient id="sword-${s.id}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="rgba(168,216,234,0.8)"/>
                    <stop offset="40%" stop-color="rgba(107,155,107,0.6)"/>
                    <stop offset="100%" stop-color="rgba(74,158,158,0.2)"/>
                  </linearGradient>
                </defs>
                <!-- 剑身 -->
                <rect x="5" y="0" width="2" height="28" fill="url(#sword-${s.id})" rx="0.5"/>
                <!-- 剑尖 -->
                <polygon points="5,0 7,0 6,-4" fill="rgba(168,216,234,0.9)"/>
                <!-- 剑格 -->
                <rect x="3" y="28" width="6" height="1.5" fill="rgba(201,168,108,0.6)" rx="0.5"/>
                <!-- 剑柄 -->
                <rect x="5.5" y="29.5" width="1" height="6" fill="rgba(139,92,246,0.4)"/>
                <!-- 剑穗 -->
                <line x1="6" y1="35.5" x2="${6 + Math.sin(s.id) * 2}" y2="40" stroke="rgba(201,168,108,0.3)" strokeWidth="0.5"/>
              </svg>
            </div>`;
        })
        .join('');

      container.innerHTML = html;
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
      container.remove();
    };
  }, []);

  return null;
}
