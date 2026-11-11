import { Outlet, createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import DocsSidebar from "@/components/DocsSidebar";
import ThemeToggle from "@/components/ThemeToggle";

export const Route = createFileRoute("/_docs")({ component: DocsLayout });

function DocsLayout() {
    return (
        <MotionConfig reducedMotion="user">
            <DocsSidebar />
            <ThemeToggle />

            <main className="mx-auto max-w-xl px-4 py-16">
                <Outlet />
            </main>
        </MotionConfig>
    );
}
