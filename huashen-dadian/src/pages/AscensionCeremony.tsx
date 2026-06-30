import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface AscensionCeremonyProps {
  onRestart: () => void;
}

export function AscensionCeremony({ onRestart }: AscensionCeremonyProps) {
  const [lit, setLit] = useState(false);
  const [showFinalText, setShowFinalText] = useState(false);
  const [clickPos, setClickPos] = useState<{ x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  // 组件卸载时清理所有 timer（防止内存泄漏）
  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  // 点燃仙烛 → 烟花齐放（已修复内存泄漏）
  const handleIgnite = useCallback(() => {
    if (lit) return;
    setLit(true);

    // 翡翠色替代粉红：金 + 紫 + 玉
    const colors = ['#C9A86C', '#6C3CE1', '#FFD700', '#E8D5A8', '#5B8C5A'];
    let count = 0;
    const interval = setInterval(() => {
      confetti({
        particleCount: 80 + Math.random() * 60,
        spread: 80 + Math.random() * 60,
        startVelocity: 25 + Math.random() * 15,
        colors: [colors[count % colors.length], '#FFFFFF', '#C9A86C'],
        origin: {
          x: 0.1 + Math.random() * 0.8,
          y: 0.1 + Math.random() * 0.5,
        },
        shapes: ['circle'],
      });
      count++;
      if (count > 12) {
        clearInterval(interval);
        const t1 = setTimeout(() => {
          for (let i = 0; i < 30; i++) {
            const t2 = setTimeout(() => {
              confetti({
                particleCount: 20,
                spread: 30,
                startVelocity: 8,
                colors: ['#FFD700', '#C9A86C', '#5B8C5A'],
                origin: {
                  x: 0.35 + Math.random() * 0.3,
                  y: 0.35 + Math.random() * 0.3,
                },
                shapes: ['circle'],
              });
            }, i * 50);
            timersRef.current.push(t2);
          }
        }, 400);
        timersRef.current.push(t1);
        const t3 = setTimeout(() => setShowFinalText(true), 2000);
        timersRef.current.push(t3);
      }
    }, 300);
  }, [lit]);

  // 点击聚灵阵 — 只响应容器直接点击（不冒泡）
  const handleContainerClick = useCallback((e: React.MouseEvent) => {
    if (e.target !== containerRef.current) return;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setClickPos({ x, y });
    const tid = setTimeout(() => setClickPos(null), 500);
    timersRef.current.push(tid);
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen p-8 flex flex-col items-center justify-center relative overflow-hidden"
      onClick={handleContainerClick}
    >
      {/* 点击聚灵阵特效 */}
      <AnimatePresence>
        {clickPos && (
          <motion.div
            className="absolute w-40 h-40 rounded-full border border-[#C9A86C]/30 pointer-events-none"
            style={{
              left: `${clickPos.x * 100}%`,
              top: `${clickPos.y * 100}%`,
              transform: 'translate(-50%, -50%)',
            }}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 6, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
        )}
      </AnimatePresence>

      {/* 飞升标题 */}
      <motion.div
        className="text-center mb-12 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2
          className="text-5xl font-serif text-white/90 tracking-wider"
          style={{ fontFamily: '"STXingkai", "华文行楷", "STKaiti", "楷体", "KaiTi", serif' }}
        >
          ✦ 化 神 飞 升 ✦
        </h2>
        <p className="text-[#C9A86C]/30 text-sm tracking-[0.3em] mt-2">
          点燃仙烛 &middot; 共庆飞升
        </p>
      </motion.div>

      {/* 仙烛 + 烛火摇曳 */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative w-56 h-64">
          {/* 仙烛底座 */}
          <div className="absolute bottom-0 w-full h-32 rounded-t-3xl bg-gradient-to-t from-[rgba(201,168,108,0.1)] to-transparent border border-[rgba(201,168,108,0.1)] backdrop-blur-sm" />

          {/* 烛火 */}
          <AnimatePresence>
            {lit && (
              <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-20"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-[#FFD700]/20 to-transparent rounded-full blur-2xl" />
                <div className="w-full h-full bg-gradient-to-t from-[#FF6B35] via-[#FFD700] to-transparent rounded-full blur-md animate-flicker" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 点燃按钮 */}
        <motion.button
          onClick={handleIgnite}
          disabled={lit}
          className={`mt-6 px-12 py-4 rounded-full border-2 transition-all duration-500 tracking-wider z-10 ${
            lit
              ? 'border-[#C9A86C]/20 text-[#C9A86C]/30 cursor-default'
              : 'border-[#C9A86C]/30 text-[#E8D5A8] hover:bg-[rgba(201,168,108,0.08)]'
          }`}
          whileHover={lit ? {} : { boxShadow: '0 0 60px rgba(201,168,108,0.1)' }}
          whileTap={lit ? {} : { scale: 0.95 }}
          aria-label={lit ? '仙火已燃' : '点燃仙烛'}
        >
          {lit ? <><span aria-hidden="true">🔥</span> 仙 火 已 燃</> : <><span aria-hidden="true">🕯️</span> 点 燃 仙 烛</>}
        </motion.button>
      </div>

      {/* 飞升结语 */}
      <AnimatePresence>
        {showFinalText && (
          <motion.div
            className="mt-16 text-center z-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.p
              className="text-3xl font-serif text-[#C9A86C]/80 tracking-wider"
              style={{ fontFamily: '"STXingkai", "华文行楷", "STKaiti", "楷体", "KaiTi", serif' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              岁岁常相见 &middot; 道心永不移
            </motion.p>
            <motion.p
              className="text-[#C9A86C]/30 text-xs tracking-[0.2em] mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              —— 化神大典 &middot; 甲辰年贺 ——
            </motion.p>
            <motion.button
              onClick={onRestart}
              className="mt-8 px-8 py-2 rounded-full border border-[rgba(201,168,108,0.15)] text-[#C9A86C]/40 hover:text-[#C9A86C]/70 hover:border-[rgba(201,168,108,0.25)] transition-all text-xs tracking-wider"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              whileHover={{ scale: 1.03 }}
              aria-label="再修仙途"
            >
              再 修 仙 途
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
