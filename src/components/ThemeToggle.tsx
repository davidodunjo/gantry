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
        <div role="group" aria-label="Theme" className="flex rounded-full bg-accent p-0.5">
            {themeOptions.map(({ theme, label, Icon }) => (
                <button
                    key={theme}
                    type="button"
                    aria-label={label}
                    aria-pressed={activeTheme === theme}
                    onClick={() => setTheme(theme)}
                    className="relative grid size-7 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors duration-100 ease-linear hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:text-foreground"
                >
                    {activeTheme === theme && (
                        <motion.span
                            layoutId="theme-toggle-indicator"
                            className="absolute inset-0 rounded-full bg-thumb shadow-xs-skeuomorphic ring-1 ring-input ring-inset"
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
