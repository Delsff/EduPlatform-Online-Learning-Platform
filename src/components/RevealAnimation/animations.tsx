import { type Transition } from 'motion/react';

export const ease = [0.16, 1, 0.3, 1] as const;

export const easeSoft = [0.22, 1, 0.36, 1] as const;

export const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeSoft, delay },
  }),
};

export const gridV = {
  hidden: {},
  show: (delay: number = 0) => ({
    transition: { staggerChildren: 0.12, delayChildren: delay },
  }),
};

export const cardV = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeSoft },
  },
};

export const viewportOnce = {
  once: true,
  amount: 'some',
  margin: '0px 0px -80px 0px',
} as const;

export const smoothSpring: Transition = {
  type: 'spring',
  stiffness: 210,
  damping: 30,
  mass: 0.9,
};

export const gentleSpring: Transition = {
  type: 'spring',
  stiffness: 150,
  damping: 28,
  mass: 1.05,
};

export const press = {
  card: {
    whileHover: {
      y: -4,
      transition: gentleSpring,
    },
    whileTap: {
      scale: 0.988,
      transition: { duration: 0.14, ease },
    },
  },
  icon: {
    whileHover: { scale: 1.05, transition: smoothSpring },
    whileTap: { scale: 0.95, transition: { duration: 0.12, ease } },
  },
  button: {
    whileHover: { scale: 1.015, transition: smoothSpring },
    whileTap: { scale: 0.975, transition: { duration: 0.12, ease } },
  },
};

export const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.08,
    },
  },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
};

export const none = {
  hidden: {},
  show: { transition: {} },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: -16 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease },
  },
};

export const fadeRight = {
  hidden: { opacity: 0, x: 16 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.6, ease },
  },
};

export const slideLeft = {
  hidden: { opacity: 0, x: -36 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease },
  },
};

export const slideRight = {
  hidden: { opacity: 0, x: 36 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.97 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.65, ease },
  },
};

export const variantMap = {
  up: fadeUp,
  left: fadeLeft,
  right: fadeRight,
  fade: fadeIn,
  slideLeft,
  slideRight,
  scale: scaleIn,
  none,
} as const;

export type VariantName = keyof typeof variantMap;
