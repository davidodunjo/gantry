import { motion } from "motion/react";
import type { ReactNode } from "react";
import { revealItemVariants } from "@/lib/revealMotion";

type TokenSectionProps = {
    id: string;
    title: string;
    description: string;
    children: ReactNode;
};

function TokenSection({ id, title, description, children }: TokenSectionProps) {
    return (
        <motion.section variants={revealItemVariants} aria-labelledby={id} className="mt-14">
            <h2 id={id} className="text-xl tracking-[-0.02em] text-foreground">
                {title}
            </h2>
            <p className="mt-2">{description}</p>

            <div className="mt-5 overflow-hidden rounded-3xl bg-card shadow-skeuomorphic ring-1 ring-input ring-inset">
                {children}
            </div>
        </motion.section>
    );
}

export default TokenSection;
