import { createContext, use } from "react";

export type Theme = "dark" | "light" | "system";

type ThemeContextValue = {
    theme: Theme;
    setTheme: (theme: Theme) => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme() {
    const themeContext = use(ThemeContext);

    if (!themeContext) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }

    return themeContext;
}
