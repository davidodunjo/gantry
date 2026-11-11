import { useEffect, useState, type ReactNode } from "react";
import { ThemeContext, type Theme } from "./ThemeContext";

const themeStorageKey = "theme";
const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

type ThemeProviderProps = { children: ReactNode };

function ThemeProvider({ children }: ThemeProviderProps) {
    const [theme, setThemeState] = useState<Theme>(
        () => (localStorage.getItem(themeStorageKey) as Theme | null) ?? "system",
    );

    useEffect(() => {
        function applyTheme() {
            document.documentElement.classList.toggle(
                "dark",
                theme === "dark" || (theme === "system" && systemDarkQuery.matches),
            );
        }

        applyTheme();

        if (theme !== "system") {
            return;
        }

        systemDarkQuery.addEventListener("change", applyTheme);

        return () => systemDarkQuery.removeEventListener("change", applyTheme);
    }, [theme]);

    function setTheme(nextTheme: Theme) {
        localStorage.setItem(themeStorageKey, nextTheme);
        setThemeState(nextTheme);
    }

    return <ThemeContext value={{ theme, setTheme }}>{children}</ThemeContext>;
}

export default ThemeProvider;
