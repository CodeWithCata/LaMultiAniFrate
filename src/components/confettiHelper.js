import confetti from 'canvas-confetti';

export const launchConfetti = () => {
  const defaults = {
    origin: { y: 0.6 },
    ticks: 250,
  };

  // Main burst
  confetti({
    ...defaults,
    particleCount: 200,
    spread: 160,
    startVelocity: 40,
    decay: 0.9,
    gravity: 0.9,
    drift: 0.5,
    colors: ['#000000', '#FFD700'], // black and yellow
  });

  

  //
};
