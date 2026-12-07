import { createFileRoute, Outlet } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import DocsHeader from "@/components/DocsHeader";
import DocsSidebar from "@/components/DocsSidebar";
import ThemeProvider from "@/contexts/theme-context/ThemeProvider";

export const Route = createFileRoute("/_docs")({ component: DocsLayout });

// The approved Docs sample: a top bar with the path, a bordered sidebar, and one reading column.
function DocsLayout() {
    return (
        <ThemeProvider>
            <MotionConfig reducedMotion="user">
                <div className="min-h-dvh">
                    <DocsHeader />

                    <div className="flex">
                        <DocsSidebar />

                        <main className="mx-auto w-full max-w-3xl min-w-0 px-4 py-10 lg:px-10">
                            <Outlet />
                        </main>
                    </div>
                </div>
            </MotionConfig>
        </ThemeProvider>
    );
}
