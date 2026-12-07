import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import type { ReactNode } from "react";
import appCss from "../styles.css?url";

// Runs before first paint so a dark-mode visitor never sees a light flash.
const themeScript = `(() => {
    let theme = null;
    try { theme = localStorage.getItem("theme"); } catch {}
    const isDark = theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", isDark);
})();`;

export const Route = createRootRoute({
    head: () => ({
        meta: [
            { charSet: "utf-8" },
            { name: "viewport", content: "width=device-width, initial-scale=1" },
            { title: "Gantry" },
            {
                name: "description",
                content:
                    "Untitled UI's look on components agents can build with, generate and drive.",
            },
        ],
        links: [{ rel: "stylesheet", href: appCss }],
    }),
    shellComponent: RootDocument,
});

type RootDocumentProps = { children: ReactNode };

function RootDocument({ children }: RootDocumentProps) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
                <HeadContent />
            </head>
            <body>
                {children}
                <TanStackDevtools
                    config={{ position: "bottom-right" }}
                    plugins={[{ name: "Tanstack Router", render: <TanStackRouterDevtoolsPanel /> }]}
                />
                <Scripts />
            </body>
        </html>
    );
}
