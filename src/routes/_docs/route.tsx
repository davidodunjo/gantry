import { Outlet, createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import DocsMobileMenu from "@/components/DocsMobileMenu";
import DocsSidebar from "@/components/DocsSidebar";
import ThemeToggle from "@/components/ThemeToggle";

export const Route = createFileRoute("/_docs")({ component: DocsLayout });

function DocsLayout() {
    return (
        <MotionConfig reducedMotion="user">
            <DocsMobileMenu />
            <DocsSidebar />
            <ThemeToggle />

            <main className="mx-auto max-w-xl px-4 pb-24 lg:pt-16 xl:max-w-2xl">
                <Outlet />
            </main>
        </MotionConfig>
    );
}
