import { createFileRoute, redirect } from "@tanstack/react-router";

// The site opens on Installation, the landing page.
export const Route = createFileRoute("/")({
    beforeLoad: () => {
        throw redirect({ to: "/installation" });
    },
});
