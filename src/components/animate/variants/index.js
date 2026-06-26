// Motion variants used across animate components
export function varContainer() {
  return {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    },
    exit: { opacity: 0 }
  };
}

export function varFade(options = {}) {
  const { distance = 20, durationIn = 0.6, durationOut = 0.48, easeIn = 'easeOut', easeOut = 'easeIn' } = options;

  const inUp = {
    initial: { y: distance, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: durationIn, ease: easeIn } },
    exit: { y: distance, opacity: 0, transition: { duration: durationOut, ease: easeOut } }
  };

  return {
    inUp
  };
}

export default null;
