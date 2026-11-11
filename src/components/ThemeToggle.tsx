import { Monitor01, Moon01, Sun } from "@untitledui/icons";
import { motion } from "motion/react";
import { useTheme } from "@/contexts/theme-context/ThemeContext";

const themeOptions = [
    { theme: "light", label: "Light theme", Icon: Sun },
    { theme: "system", label: "System theme", Icon: Monitor01 },
    { theme: "dark", label: "Dark theme", Icon: Moon01 },
] as const;

function ThemeToggle() {
    const { theme: activeTheme, setTheme } = useTheme();

    return (
        <div
            role="group"
            aria-label="Theme"
            className="absolute top-4 right-4 z-40 flex rounded-full bg-card p-0.5 shadow-skeuomorphic ring-1 ring-border ring-inset lg:fixed"
        >
            {themeOptions.map(({ theme, label, Icon }) => (
                <button
                    key={theme}
                    type="button"
                    aria-label={label}
                    aria-pressed={activeTheme === theme}
                    onClick={() => setTheme(theme)}
                    className="relative grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:text-foreground"
                >
                    {activeTheme === theme && (
                        <motion.span
                            layoutId="theme-toggle-indicator"
                            className="absolute inset-0 rounded-full bg-accent"
                            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                        />
                    )}
                    <Icon className="relative size-3.5" />
                </button>
            ))}
        </div>
    );
}

export default ThemeToggle;
