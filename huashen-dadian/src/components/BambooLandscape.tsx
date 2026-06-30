// 凡人修仙传 · 远山竹海剪影
export function BambooLandscape() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[1] pointer-events-none" aria-hidden="true">
      <svg
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        className="w-full"
        style={{ height: 'min(280px, 35vh)' }}
      >
        {/* 远山 — 层次1 */}
        <path
          d="M0 280 L0 180 Q100 120 200 160 Q300 100 400 140 Q500 80 600 130 Q700 90 800 120 Q900 70 1000 110 Q1100 60 1200 100 Q1300 80 1440 90 L1440 280 Z"
          fill="#0A0620"
        />
        {/* 远山 — 层次2（金边） */}
        <path
          d="M0 280 L0 200 Q150 150 280 190 Q400 130 520 175 Q650 110 780 155 Q900 100 1020 145 Q1150 95 1280 135 Q1380 105 1440 120 L1440 280 Z"
          fill="#0C0825"
          stroke="rgba(201,168,108,0.08)"
          strokeWidth="1"
        />
        {/* 竹林 — 层次3 */}
        <g fill="#08061A" stroke="rgba(107,155,107,0.06)" strokeWidth="0.5">
          {[...Array(18)].map((_, i) => {
            const x = 40 + i * 80 + Math.sin(i * 1.7) * 20;
            const h = 60 + Math.sin(i * 0.8) * 40;
            return (
              <g key={i}>
                {/* 竹竿 */}
                <rect x={x - 2} y={280 - h} width={4} height={h} rx={1} />
                {/* 竹节 */}
                <rect x={x - 3} y={280 - h + h * 0.3} width={6} height={2} rx={1} opacity={0.5} />
                <rect x={x - 3} y={280 - h + h * 0.6} width={6} height={2} rx={1} opacity={0.5} />
                {/* 竹叶 */}
                <ellipse cx={x - 6} cy={280 - h + 10} rx={12} ry={3} transform={`rotate(${-30 - i * 5}, ${x - 6}, ${280 - h + 10})`} opacity={0.15} />
                <ellipse cx={x + 6} cy={280 - h + 15} rx={10} ry={2.5} transform={`rotate(${25 + i * 4}, ${x + 6}, ${280 - h + 15})`} opacity={0.12} />
              </g>
            );
          })}
        </g>
        {/* 雾气 */}
        <ellipse cx="720" cy="260" rx="800" ry="30" fill="rgba(168,216,234,0.03)" />
        <ellipse cx="400" cy="270" rx="500" ry="20" fill="rgba(168,216,234,0.02)" />
      </svg>
    </div>
  );
}
