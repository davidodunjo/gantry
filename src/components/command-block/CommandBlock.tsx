import { SwitchVertical01 } from "@untitledui/icons";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import CommandBlockName from "@/components/command-block/CommandBlockName";
import CopyButton from "@/components/CopyButton";

const packageManagers = [
    { name: "bun", runner: "bunx" },
    { name: "npm", runner: "npx" },
] as const;
// The full URL installs with no setup, unlike @gantry/<name>, which needs a components.json entry.
const registryUrl = "https://gantry.ronaodunjo.workers.dev/r";
const packageManagerStorageKey = "package-manager";
const nameCycleMilliseconds = 2800;
const runnerTransition = { type: "spring", bounce: 0.2, duration: 0.4 } as const;

type CommandBlockProps = { componentNames: readonly string[] };

function CommandBlock({ componentNames }: CommandBlockProps) {
    const [activeManagerName, setActiveManagerName] = useState(
        () => localStorage.getItem(packageManagerStorageKey) ?? "bun",
    );
    const [nameIndex, setNameIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const shouldReduceMotion = useReducedMotion();
    const activeManager =
        packageManagers.find((manager) => manager.name === activeManagerName) ?? packageManagers[0];
    const nextManager =
        packageManagers.find((manager) => manager !== activeManager) ?? activeManager;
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

    function handleManagerSwitch() {
        localStorage.setItem(packageManagerStorageKey, nextManager.name);
        setActiveManagerName(nextManager.name);
    }

    return (
        <div
            className="flex h-12 w-fit max-w-full items-center gap-1 rounded-full bg-card p-1.5 shadow-skeuomorphic ring-1 ring-input ring-inset"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
        >
            <button
                type="button"
                aria-label={`${activeManager.runner}, switch to ${nextManager.name}`}
                onClick={handleManagerSwitch}
                className="flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-secondary ps-3.5 pe-2.5 font-mono text-[13px] text-foreground transition-colors duration-100 ease-linear hover:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
                <motion.span
                    className="relative h-5 overflow-hidden"
                    initial={false}
                    animate={{ width: `${activeManager.runner.length}ch` }}
                    transition={shouldReduceMotion ? { duration: 0 } : runnerTransition}
                >
                    <AnimatePresence initial={false} mode="popLayout">
                        <motion.span
                            key={activeManager.runner}
                            className="block leading-5"
                            initial={shouldReduceMotion ? { opacity: 0 } : { y: "100%" }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={shouldReduceMotion ? { opacity: 0 } : { y: "-100%" }}
                            transition={shouldReduceMotion ? { duration: 0.1 } : runnerTransition}
                        >
                            {activeManager.runner}
                        </motion.span>
                    </AnimatePresence>
                </motion.span>
                <SwitchVertical01 aria-hidden="true" className="size-3.5 text-foreground/40" />
            </button>

            <code className="no-scrollbar min-w-0 scroll-fade-x overflow-x-auto px-2 font-mono text-[13px] whitespace-nowrap text-muted-foreground [direction:rtl]">
                <span dir="ltr">
                    shadcn@latest add <span className="text-foreground/50">{registryUrl}/</span>
                    <CommandBlockName name={componentName} />
                    <span className="text-foreground/50">.json</span>
                </span>
            </code>

            <CopyButton
                text={`${activeManager.runner} shadcn@latest add ${registryUrl}/${componentName}.json`}
                className="size-9 shrink-0 rounded-full bg-primary hover:bg-primary/90 [&_svg]:text-primary-foreground hover:[&_svg]:text-primary-foreground"
            />
        </div>
    );
}

export default CommandBlock;
