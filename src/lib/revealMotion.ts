import type { Variants } from "motion/react";

export const revealContainerVariants: Variants = {
    visible: { transition: { staggerChildren: 0.07 } },
};

export const revealItemVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};
