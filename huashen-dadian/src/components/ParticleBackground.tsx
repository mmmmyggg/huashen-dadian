import Particles from '@tsparticles/react';
import { useMemo } from 'react';

export function ParticleBackground() {
  const options = useMemo(() => ({
    fullScreen: false,
    background: { color: 'transparent' },
    particles: {
      number: { value: 400, density: { enable: true } },
      color: { value: ['#C9A86C', '#6C3CE1', '#E8D5A8', '#FFFFFF', '#F0D68A'] },
      opacity: {
        value: { min: 0.3, max: 0.9 },
        animation: { enable: true, speed: 0.6, sync: false },
      },
      size: { value: { min: 2, max: 6 } },
      move: {
        enable: true,
        speed: 0.35,
        direction: 'none' as const,
        random: true,
        outModes: 'out' as const,
        attract: { enable: true, rotateX: 600, rotateY: 600 },
      },
      links: {
        enable: true,
        color: '#C9A86C',
        distance: 140,
        width: 1,
        opacity: 0.25,
        triangles: { enable: false },
      },
      twinkle: {
        particles: { enable: true, frequency: 0.03, opacity: 0.9 },
      },
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'attract' as const },
        onClick: { enable: true, mode: 'push' as const },
      },
      modes: {
        attract: { distance: 180, duration: 0.4, factor: 4 },
        push: { quantity: 10 },
      },
    },
    detectRetina: true,
  }), []);

  return (
    <Particles
      id="tsparticles"
      className="fixed inset-0 -z-10"
      options={options}
    />
  );
}
