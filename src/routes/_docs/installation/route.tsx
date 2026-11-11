import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import CommandBlock from "@/components/command-block/CommandBlock";
import { componentLinks } from "@/configs/navigationConfig";
import {
    revealContainerVariants as pageVariants,
    revealItemVariants as itemVariants,
} from "@/lib/revealMotion";

const installableComponentNames = componentLinks.map((componentLink) =>
    componentLink.name.toLowerCase().replaceAll(" ", "-"),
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
                shadcn is the foundation. Gantry is the design system.
            </motion.h1>

            <motion.p variants={itemVariants} className="mt-5">
                shadcn components with the Untitled UI look.
            </motion.p>

            <motion.div variants={itemVariants} className="mt-10">
                <CommandBlock componentNames={installableComponentNames} />
            </motion.div>

            <motion.p variants={itemVariants} className="mt-4 text-sm">
                Once it is published, run it in a project{" "}
                <a
                    href="https://ui.shadcn.com/docs/installation"
                    className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-current"
                >
                    set up with shadcn
                </a>
                .
            </motion.p>
        </motion.article>
    );
}
