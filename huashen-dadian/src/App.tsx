import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ParticleBackground } from './components/ParticleBackground';
import { BambooLandscape } from './components/BambooLandscape';
import { FlyingSwords } from './components/FlyingSwords';
import { BambooLeaves } from './components/BambooLeaves';
import { SplashScreen } from './pages/SplashScreen';
import { BlessingWall } from './pages/BlessingWall';
import { AscensionCeremony } from './pages/AscensionCeremony';

type Stage = 'splash' | 'blessing' | 'ceremony';

export default function App() {
  const [stage, setStage] = useState<Stage>('splash');

  return (
    <ParticlesProvider init={loadSlim}>
      <ErrorBoundary>
        <div className="relative min-h-screen overflow-x-hidden bg-[#08041A]">
          {/* 全局灵气粒子背景 */}
          <ParticleBackground />

          {/* 凡人修仙传 · 视觉层 */}
          <BambooLandscape />
          <FlyingSwords />
          <BambooLeaves />

          {/* 内容层 */}
          <div className="relative z-10 pointer-events-none">
            <AnimatePresence mode="wait">
              {stage === 'splash' && (
                <motion.div
                  key="splash"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.8 }}
                  className="pointer-events-auto"
                >
                  <SplashScreen
                    onEnter={() => setStage('blessing')}
                    honoreeName="惠 道 友"
                  />
                </motion.div>
              )}

              {stage === 'blessing' && (
                <motion.div
                  key="blessing"
                  initial={{ opacity: 0, x: 80 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -80 }}
                  transition={{ duration: 0.6 }}
                  className="pointer-events-auto"
                >
                  <BlessingWall
                    onNext={() => setStage('ceremony')}
                    onBack={() => setStage('splash')}
                  />
                </motion.div>
              )}

              {stage === 'ceremony' && (
                <motion.div
                  key="ceremony"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.8 }}
                  className="pointer-events-auto"
                >
                  <AscensionCeremony onRestart={() => setStage('splash')} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </ErrorBoundary>
    </ParticlesProvider>
  );
}
