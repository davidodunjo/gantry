import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import CommandBlock from "@/components/CommandBlock";
import {
    revealContainerVariants as pageVariants,
    revealItemVariants as itemVariants,
} from "@/lib/revealMotion";

export const Route = createFileRoute("/_docs/installation")({ component: InstallationPage });

function InstallationPage() {
    return (
        <motion.article
            className="pt-[10vh] text-[15px] leading-normal text-muted-foreground"
            variants={pageVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.p variants={itemVariants} className="text-sm">
                Installation
            </motion.p>

            <motion.h1
                variants={itemVariants}
                className="mt-3 text-[40px] leading-[1.08] tracking-[-0.03em] text-balance text-foreground"
            >
                shadcn is the foundation. Gantry is the design system.
            </motion.h1>

            <motion.p variants={itemVariants} className="mt-5">
                shadcn components with the Untitled UI look.
            </motion.p>

            <motion.div variants={itemVariants} className="-mx-4 mt-10">
                <CommandBlock command="bunx shadcn@latest add @gantry/button" />
            </motion.div>

            <motion.p variants={itemVariants} className="mt-4 text-sm">
                Run it in a project{" "}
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
