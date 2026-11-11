import { motion } from "motion/react";
import type { ReactNode } from "react";
import CommandBlock from "@/components/command-block/CommandBlock";
import { revealContainerVariants, revealItemVariants } from "@/lib/revealMotion";

// David hid the In context sections for now. Set this to true to bring them back.
const areExamplesVisible = false;

type ComponentPageProps = {
    name: string;
    description: string;
    examples?: ReactNode;
    children: ReactNode;
};

function ComponentPage({ name, description, examples, children }: ComponentPageProps) {
    return (
        <motion.article
            variants={revealContainerVariants}
            initial="hidden"
            animate="visible"
            className="pt-4 text-[15px] leading-normal text-muted-foreground lg:pt-[6vh]"
        >
            <motion.p variants={revealItemVariants} className="text-sm">
                Components
            </motion.p>

            <motion.h1
                variants={revealItemVariants}
                className="mt-3 text-[34px] leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[40px]"
            >
                {name}
            </motion.h1>

            <motion.p variants={revealItemVariants} className="mt-4 sm:mt-5">
                {description}
            </motion.p>

            <motion.div variants={revealItemVariants} className="mt-8 sm:mt-10">
                {children}
            </motion.div>

            <motion.div variants={revealItemVariants} className="mt-3">
                <CommandBlock componentNames={[name.toLowerCase().replaceAll(" ", "-")]} />
            </motion.div>

            {areExamplesVisible && examples}
        </motion.article>
    );
}

export default ComponentPage;
