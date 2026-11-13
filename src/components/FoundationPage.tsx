import { motion } from "motion/react";
import type { ReactNode } from "react";
import { revealContainerVariants, revealItemVariants } from "@/lib/revealMotion";

type FoundationPageProps = {
    title: string;
    description: string;
    children: ReactNode;
};

function FoundationPage({ title, description, children }: FoundationPageProps) {
    return (
        <motion.article
            variants={revealContainerVariants}
            initial="hidden"
            animate="visible"
            className="pt-4 pb-24 text-[15px] leading-normal text-muted-foreground lg:pt-[6vh]"
        >
            <motion.p variants={revealItemVariants} className="text-sm">
                Foundations
            </motion.p>
            <motion.h1
                variants={revealItemVariants}
                className="mt-3 text-[34px] leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[40px]"
            >
                {title}
            </motion.h1>
            <motion.p variants={revealItemVariants} className="mt-4 sm:mt-5">
                {description}
            </motion.p>

            {children}
        </motion.article>
    );
}

export default FoundationPage;
