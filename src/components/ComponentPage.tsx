import { motion } from "motion/react";
import type { ReactNode } from "react";
import CommandBlock from "@/components/CommandBlock";
import { revealContainerVariants, revealItemVariants } from "@/lib/revealMotion";

type ComponentPageProps = {
    name: string;
    description: string;
    children: ReactNode;
};

function ComponentPage({ name, description, children }: ComponentPageProps) {
    return (
        <motion.article
            variants={revealContainerVariants}
            initial="hidden"
            animate="visible"
            className="pt-[6vh] text-[15px] leading-normal text-muted-foreground"
        >
            <motion.p variants={revealItemVariants} className="text-sm">
                Components
            </motion.p>

            <motion.h1
                variants={revealItemVariants}
                className="mt-3 text-[40px] leading-[1.08] tracking-[-0.03em] text-foreground"
            >
                {name}
            </motion.h1>

            <motion.p variants={revealItemVariants} className="mt-5">
                {description}
            </motion.p>

            <motion.div variants={revealItemVariants} className="mt-10">
                {children}
            </motion.div>

            <motion.div variants={revealItemVariants} className="mt-4">
                <CommandBlock
                    command={`bunx shadcn@latest add @gantry/${name.toLowerCase().replaceAll(" ", "-")}`}
                />
            </motion.div>
        </motion.article>
    );
}

export default ComponentPage;
