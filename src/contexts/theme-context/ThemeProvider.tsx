import { type ReactNode, useEffect } from "react";
import { type Theme, ThemeContext } from "@/contexts/theme-context/ThemeContext";
import { useStoredValue } from "@/hooks/useStoredValue";

// The same key the inline script in __root.tsx reads before first paint.
const themeStorageKey = "theme";

type ThemeProviderProps = { children: ReactNode };

function ThemeProvider({ children }: ThemeProviderProps) {
    const [storedTheme, setStoredTheme] = useStoredValue(themeStorageKey);
    const theme: Theme = storedTheme === "light" || storedTheme === "dark" ? storedTheme : "system";

    useEffect(() => {
        const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

        function applyTheme() {
            const isDark = theme === "dark" || (theme === "system" && systemDarkQuery.matches);
            document.documentElement.classList.toggle("dark", isDark);
        }

        applyTheme();

        if (theme !== "system") return;

        systemDarkQuery.addEventListener("change", applyTheme);

        return () => systemDarkQuery.removeEventListener("change", applyTheme);
    }, [theme]);

    function setTheme(nextTheme: Theme) {
        setStoredTheme(nextTheme === "system" ? null : nextTheme);
    }

    return <ThemeContext value={{ theme, setTheme }}>{children}</ThemeContext>;
}

export default ThemeProvider;
