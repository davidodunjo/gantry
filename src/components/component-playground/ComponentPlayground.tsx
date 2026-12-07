import { motion } from "motion/react";
import type { ReactNode } from "react";
import BaseSwitch from "@/components/BaseSwitch";
import PlaygroundControls from "@/components/component-playground/PlaygroundControls";
import { useComponentBase } from "@/hooks/useComponentBase";
import type { Playground } from "@/hooks/usePlayground";

type ComponentPlaygroundProps = { playground?: Playground; children: ReactNode };

function ComponentPlayground({ playground, children }: ComponentPlaygroundProps) {
    const base = useComponentBase();
    const restagingValues = playground
        ? Object.entries(playground.options)
              .filter(([, option]) => option.restage !== false)
              .map(([name]) => playground.values[name])
        : [];
    const stageKey = [base, ...restagingValues].join("-");

    return (
        <div data-slot="playground" className="flex flex-col gap-4">
            <BaseSwitch />

            <div className="grid min-h-72 grid-cols-[minmax(0,1fr)] place-items-center rounded-xl bg-secondary px-4 py-10">
                <motion.div
                    key={stageKey}
                    className="max-w-full"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                >
                    {children}
                </motion.div>
            </div>

            {playground && <PlaygroundControls playground={playground} />}
        </div>
    );
}

export default ComponentPlayground;
