import type { Transition, Variants } from "framer-motion";

export const snappySpring: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 30,
};

export const gentleEase: Transition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1],
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: gentleEase,
  },
};
