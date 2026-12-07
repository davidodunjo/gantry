import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type CommandBlockNameProps = { name: string };

function CommandBlockName({ name }: CommandBlockNameProps) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.span
            className="relative inline-block h-lh align-top"
            initial={false}
            animate={{ width: `${name.length}ch` }}
            transition={
                shouldReduceMotion ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.5 }
            }
        >
            <span className="sr-only">{name}</span>

            <AnimatePresence mode="wait">
                <motion.span
                    key={name}
                    aria-hidden="true"
                    className="absolute inset-0 text-foreground"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.12 }}
                >
                    {[...name].map((letter, letterIndex) => (
                        <motion.span
                            key={`${name}-${letterIndex}`}
                            className="inline-block"
                            initial={
                                shouldReduceMotion
                                    ? false
                                    : { opacity: 0, filter: "blur(3px)", y: 4 }
                            }
                            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                            transition={{
                                delay: 0.12 + letterIndex * 0.028,
                                duration: 0.32,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            {letter}
                        </motion.span>
                    ))}
                </motion.span>
            </AnimatePresence>
        </motion.span>
    );
}

export default CommandBlockName;
