import { createFileRoute, redirect } from "@tanstack/react-router";

// Until the landing page samples are picked, the site opens on the first component.
export const Route = createFileRoute("/")({
    beforeLoad: () => {
        throw redirect({ to: "/components/button" });
    },
});
