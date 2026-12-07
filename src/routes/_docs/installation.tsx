import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import CommandBlock from "@/components/command-block/CommandBlock";
import { componentLinks } from "@/configs/navigationConfig";
import {
    revealItemVariants as itemVariants,
    revealContainerVariants as pageVariants,
} from "@/lib/revealMotion";

const installableComponentNames = componentLinks.map((componentLink) =>
    componentLink.name.toLowerCase().replaceAll(" ", "-"),
);

export const Route = createFileRoute("/_docs/installation")({ component: InstallationPage });

// The landing page, from the old Gantry: one statement, one line on what it is, and the command
// that installs everything.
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
