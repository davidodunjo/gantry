import { createFileRoute } from "@tanstack/react-router";
import { motion, type Variants } from "motion/react";
import CommandBlock from "@/components/command-block/CommandBlock";
import { componentLinks, toComponentSlug } from "@/configs/navigationConfig";

const pageVariants: Variants = {
    visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const installableComponentNames = componentLinks.map((componentLink) =>
    toComponentSlug(componentLink.name),
);

export const Route = createFileRoute("/_docs/installation")({ component: InstallationPage });

function InstallationPage() {
    return (
        <motion.article
            className="pt-[6vh] text-[15px] leading-normal text-muted-foreground"
            variants={pageVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.p variants={itemVariants} className="text-sm">
                Installation
            </motion.p>

            <motion.h1
                variants={itemVariants}
                className="mt-3 text-[34px] leading-[1.08] tracking-[-0.03em] text-balance text-foreground sm:text-[40px]"
            >
                shadcn, with a gneisser finish.
            </motion.h1>

            <motion.p variants={itemVariants} className="mt-5">
                shadcn components with the Untitled UI look.
            </motion.p>

            <motion.p variants={itemVariants} className="mt-1">
                Use it in a project set up with{" "}
                <a
                    href="https://ui.shadcn.com/docs/installation"
                    className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-current"
                >
                    shadcn
                </a>
                .
            </motion.p>

            <motion.div variants={itemVariants} className="mt-8">
                <CommandBlock componentNames={installableComponentNames} />
            </motion.div>
        </motion.article>
    );
}
