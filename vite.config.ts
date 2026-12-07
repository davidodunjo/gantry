import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

const onVercel = Boolean(process.env.VERCEL);

export default defineConfig({
    resolve: { tsconfigPaths: true },
    plugins: [
        devtools(),
        onVercel ? [] : cloudflare({ viteEnvironment: { name: "ssr" } }),
        tailwindcss(),
        tanstackStart(),
        onVercel ? nitro() : [],
        viteReact(),
    ],
});
