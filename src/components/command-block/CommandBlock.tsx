import { motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useState } from "react";
import CommandBlockName from "@/components/command-block/CommandBlockName";
import CopyButton from "@/components/CopyButton";

const packageManagers = [
    { name: "bun", runner: "bunx" },
    { name: "npm", runner: "npx" },
] as const;
const packageManagerStorageKey = "package-manager";
const nameCycleMilliseconds = 2800;

type CommandBlockProps = { componentNames: readonly string[] };

function CommandBlock({ componentNames }: CommandBlockProps) {
    const [activeManagerName, setActiveManagerName] = useState(
        () => localStorage.getItem(packageManagerStorageKey) ?? "bun",
    );
    const [nameIndex, setNameIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const shouldReduceMotion = useReducedMotion();
    const layoutId = useId();
    const activeManager =
        packageManagers.find((manager) => manager.name === activeManagerName) ?? packageManagers[0];
    const componentName = componentNames[nameIndex];
    const canCycle = componentNames.length > 1 && !isPaused && !shouldReduceMotion;

    useEffect(() => {
        if (!canCycle) return;

        const cycleTimer = setInterval(
            () => setNameIndex((index) => (index + 1) % componentNames.length),
            nameCycleMilliseconds,
        );

        return () => clearInterval(cycleTimer);
    }, [canCycle, componentNames.length]);

    function handleManagerChange(managerName: string) {
        localStorage.setItem(packageManagerStorageKey, managerName);
        setActiveManagerName(managerName);
    }

    return (
        <div
            className="rounded-[20px] bg-accent p-1.5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
        >
            <div className="flex items-center justify-between gap-2 ps-0.5 pb-1.5">
                <div role="group" aria-label="Package manager" className="flex gap-0.5">
                    {packageManagers.map((manager) => (
                        <button
                            key={manager.name}
                            type="button"
                            aria-pressed={manager.name === activeManager.name}
                            onClick={() => handleManagerChange(manager.name)}
                            className="relative h-7 cursor-pointer rounded-full px-3 font-mono text-xs text-muted-foreground transition-colors duration-100 ease-linear hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:text-foreground"
                        >
                            {manager.name === activeManager.name && (
                                <motion.span
                                    layoutId={layoutId}
                                    className="absolute inset-0 rounded-full bg-thumb shadow-xs ring-1 ring-border ring-inset"
                                    transition={{ type: "spring", bounce: 0.15, duration: 0.35 }}
                                />
                            )}
                            <span className="relative">{manager.name}</span>
                        </button>
                    ))}
                </div>

                <CopyButton
                    text={`${activeManager.runner} shadcn@latest add @gantry/${componentName}`}
                    className="size-8 shrink-0 rounded-full"
                />
            </div>

            <div className="rounded-[14px] bg-card shadow-xs ring-1 ring-border ring-inset">
                <code className="block [scrollbar-width:none] overflow-x-auto px-4 py-3.5 font-mono text-[13px] whitespace-nowrap">
                    <span className="text-foreground/30 select-none">$ </span>
                    <span className="text-foreground">{activeManager.runner}</span>
                    <span className="text-muted-foreground"> shadcn@latest add </span>
                    <span className="text-foreground/50">@gantry/</span>
                    <CommandBlockName name={componentName} />
                </code>
            </div>

            <p className="px-2.5 pt-2 pb-1 text-xs text-muted-foreground">
                The @gantry registry is not published yet, so this will not run today.
            </p>
        </div>
    );
}

export default CommandBlock;
