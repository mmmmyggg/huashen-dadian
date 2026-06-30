import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

interface SplashScreenProps {
  onEnter: () => void;
  honoreeName?: string;
}

export function SplashScreen({ onEnter, honoreeName = '道 友' }: SplashScreenProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const [hoverName, setHoverName] = useState(false);
  const [craneVisible, setCraneVisible] = useState(true);
  const [craneFlying, setCraneFlying] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // rAF throttled mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current || rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / 10;
        const y = (e.clientY - rect.top - rect.height / 2) / 10;
        setMousePos({ x, y });
        rafRef.current = 0;
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleEnter = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(onEnter, 400);
  }, [onEnter]);

  const handleCraneClick = () => {
    setCraneFlying(true);
    setTimeout(() => setCraneVisible(false), 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative">
      {/* 水墨扩散过渡层 */}
      {isTransitioning && (
        <motion.div
          className="fixed inset-0 z-50 bg-[#08041A] pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        />
      )}

      {/* 灵鹤 */}
      {craneVisible && (
        <motion.button
          className="absolute top-12 right-12 text-[#C9A86C]/25 hover:text-[#C9A86C]/50 text-5xl select-none z-10 bg-transparent border-none cursor-pointer transition-colors duration-500"
          animate={craneFlying ? { x: 200, y: -200, opacity: 0, scale: 0.5, rotate: 30 } : {}}
          whileHover={{ scale: 1.1, y: -4 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          onClick={handleCraneClick}
          aria-label="点击仙鹤，送其飞离"
        >
          <span aria-hidden="true">🦅</span>
        </motion.button>
      )}

      {/* 入场动画在外层，3D 视差在内层（避开 framer-motion transform 覆盖） */}
      <motion.div
        className="w-full max-w-2xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div
          ref={cardRef}
          className="relative w-full p-14 rounded-3xl backdrop-blur-2xl border border-[rgba(201,168,108,0.2)] bg-[rgba(10,6,30,0.6)]"
          style={{
            transform: `perspective(800px) rotateX(${-mousePos.y * 0.8}deg) rotateY(${mousePos.x * 0.8}deg)`,
            boxShadow: '0 0 100px rgba(201,168,108,0.06)',
            transition: 'transform 0.1s ease-out',
          }}
        >
          {/* 灵光跟随鼠标 */}
          <div
            className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[rgba(201,168,108,0.08)] blur-[80px] pointer-events-none"
            style={{ transform: `translate(${mousePos.x * 4}px, ${mousePos.y * 4}px)` }}
          />
          <div
            className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-[rgba(108,60,225,0.05)] blur-[70px] pointer-events-none"
            style={{ transform: `translate(${-mousePos.x * 3}px, ${-mousePos.y * 3}px)` }}
          />

          <div className="relative text-center">
            <div className="text-[#C9A86C] text-xs tracking-[0.4em] mb-6 font-light">
              ─── 凡 人 修 仙 ───
            </div>

            <motion.h1
              className="text-7xl font-serif text-white mb-2 tracking-wider"
              style={{
                fontFamily: '"STXingkai", "华文行楷", "STKaiti", "楷体", "KaiTi", serif',
                textShadow: hoverName
                  ? '0 0 40px rgba(201,168,108,0.5), 0 0 80px rgba(201,168,108,0.2)'
                  : '0 0 20px rgba(201,168,108,0.2)',
              }}
              onMouseEnter={() => setHoverName(true)}
              onMouseLeave={() => setHoverName(false)}
              animate={hoverName ? { scale: 1.05 } : { scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {honoreeName}
            </motion.h1>

            <p className="text-2xl text-[#C9A86C]/60 font-light tracking-wider mt-2">
              恭贺 · 化神大典
            </p>

            <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#C9A86C]/40 to-transparent mx-auto my-8" />

            <p className="text-gray-400/70 text-sm leading-relaxed max-w-sm mx-auto font-light">
              凡人之躯 · 逆天修行
              <br />
              从黄枫谷到星海 · 自炼气至化神
            </p>

            <p className="text-[#7CB77B]/40 text-xs tracking-wider mt-4">
              灵根天成 · 大道可期
            </p>

            <motion.button
              className="mt-12 px-14 py-4 rounded-full bg-gradient-to-r from-[#C9A86C]/20 via-[#6C3CE1]/20 to-[#C9A86C]/20 border border-[#C9A86C]/30 text-[#E8D5A8] font-semibold tracking-[0.2em] transition-all duration-500"
              whileHover={{ scale: 1.03, boxShadow: '0 0 60px rgba(201,168,108,0.2)' }}
              whileTap={{ scale: 0.95 }}
              onClick={handleEnter}
              disabled={isTransitioning}
            >
              启 封 仙 帖 &rarr;
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
