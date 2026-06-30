import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { presetWishes, type Wish } from '../data/wishes';

interface BlessingWallProps {
  onNext: () => void;
  onBack: () => void;
}

export function BlessingWall({ onNext, onBack }: BlessingWallProps) {
  const [wishes, setWishes] = useState<Wish[]>(presetWishes);
  const [input, setInput] = useState('');
  const [hoverCard, setHoverCard] = useState<number | null>(null);
  const [blessingCount, setBlessingCount] = useState(presetWishes.length);
  const [inputError, setInputError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const idCounterRef = useRef(Date.now()); // 防止重复 key

  const handleAddWish = () => {
    if (!input.trim()) {
      setInputError(true);
      setTimeout(() => setInputError(false), 600);
      return;
    }
    const newWish: Wish = {
      id: idCounterRef.current++, // 自增 ID，防 duplicate key
      text: input.trim(),
      from: '道友',
    };
    setWishes([newWish, ...wishes]);
    setBlessingCount((prev) => prev + 1);
    setInput('');
    setInputError(false);
    inputRef.current?.focus();
  };

  return (
    <div className="min-h-screen p-8 flex flex-col">
      {/* 顶部导航 */}
      <div className="flex justify-between items-center max-w-6xl w-full mx-auto mb-8">
        <button
          onClick={onBack}
          className="text-[#C9A86C]/50 hover:text-[#C9A86C] transition-colors text-sm tracking-wider"
        >
          &larr; 返 回 仙 帖
        </button>
        <div className="text-[#C9A86C]/40 text-sm tracking-wider">
          仙 缘 &middot; {blessingCount} 道
        </div>
        <button
          onClick={onNext}
          className="px-6 py-2 rounded-full border border-[#C9A86C]/20 text-[#C9A86C]/60 hover:text-[#C9A86C] hover:border-[#C9A86C]/40 transition-all text-sm tracking-wider"
        >
          前 往 化 神 &rarr;
        </button>
      </div>

      {/* 标题 */}
      <div className="text-center mb-10">
        <h2
          className="text-4xl font-serif text-white/80 tracking-wider"
          style={{ fontFamily: '"STXingkai", "华文行楷", "STKaiti", "楷体", "KaiTi", serif' }}
        >
          仙 友 赐 福
        </h2>
        <p className="text-[#C9A86C]/30 text-sm tracking-[0.3em] mt-2">
          悬停观灵 &middot; 点墨寄愿
        </p>
      </div>

      {/* 自定义输入 */}
      <div className="flex gap-3 max-w-2xl w-full mx-auto mb-10">
        <div className="flex-1 relative">
          <label htmlFor="wish-input" className="sr-only">书写灵笺</label>
          <input
            id="wish-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => { setInput(e.target.value); setInputError(false); }}
            onKeyDown={(e) => e.key === 'Enter' && handleAddWish()}
            placeholder="书 写 灵 笺 ..."
            maxLength={100}
            className={`w-full px-6 py-3 rounded-full bg-[rgba(201,168,108,0.04)] border text-[#E8D5A8] placeholder-[#C9A86C]/30 focus:outline-none transition-all ${
              inputError
                ? 'border-[#FF6B35] animate-[flicker_0.3s_ease]'
                : 'border-[rgba(201,168,108,0.1)] focus:border-[#C9A86C]/40'
            }`}
          />
        </div>
        <motion.button
          onClick={handleAddWish}
          className="px-8 py-3 rounded-full bg-[rgba(201,168,108,0.06)] border border-[#C9A86C]/20 text-[#C9A86C]/70 hover:bg-[rgba(201,168,108,0.12)] transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
        >
          赐 福 ✦
        </motion.button>
      </div>

      {/* 祝福卡片网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl w-full mx-auto flex-1 overflow-y-auto pb-8">
        <AnimatePresence>
          {wishes.map((wish, index) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              className="group relative"
              onMouseEnter={() => setHoverCard(wish.id)}
              onMouseLeave={() => setHoverCard(null)}
            >
              <div
                className={`p-6 rounded-2xl backdrop-blur-sm border transition-all duration-500 cursor-default
                  ${
                    hoverCard === wish.id
                      ? 'bg-[rgba(201,168,108,0.08)] border-[rgba(201,168,108,0.3)] scale-[1.02]'
                      : 'bg-[rgba(10,6,30,0.3)] border-[rgba(201,168,108,0.06)]'
                  }`}
                style={{
                  boxShadow:
                    hoverCard === wish.id
                      ? '0 0 60px rgba(201,168,108,0.05)'
                      : 'none',
                }}
              >
                {hoverCard === wish.id && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[rgba(201,168,108,0.03)] via-[rgba(108,60,225,0.03)] to-transparent pointer-events-none" />
                )}
                <p
                  className={`text-[#E8D5A8]/80 text-sm leading-relaxed transition-all duration-500 ${
                    hoverCard === wish.id ? 'text-white/90' : ''
                  }`}
                >
                  {wish.text}
                </p>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-[#C9A86C]/30 text-xs">
                    —— {wish.from || '仙友'}
                  </span>
                  {hoverCard === wish.id && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-[#C9A86C]/20 text-xs"
                    >
                      ✦ 灵 签
                    </motion.span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
