import { createFileRoute, Outlet } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import DocsHeader from "@/components/DocsHeader";
import DocsSidebar from "@/components/DocsSidebar";
import { validateBaseSearch } from "@/configs/componentBases";
import ThemeProvider from "@/contexts/theme-context/ThemeProvider";

export const Route = createFileRoute("/_docs")({
    validateSearch: validateBaseSearch,
    component: DocsLayout,
});

function DocsLayout() {
    return (
        <ThemeProvider>
            <MotionConfig reducedMotion="user">
                <div className="flex min-h-dvh">
                    <DocsSidebar />

                    <div className="flex min-w-0 flex-1 flex-col">
                        <DocsHeader />

                        <main className="mx-auto w-full max-w-3xl min-w-0 px-4 pt-6 pb-10 lg:px-10">
                            <Outlet />
                        </main>
                    </div>
                </div>
            </MotionConfig>
        </ThemeProvider>
    );
}
