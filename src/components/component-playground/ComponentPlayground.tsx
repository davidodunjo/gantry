import { motion } from "motion/react";
import type { ReactNode } from "react";
import BaseSwitch from "@/components/BaseSwitch";

type ComponentPlaygroundProps = {
    stageKey: string;
    controls: ReactNode;
    children: ReactNode;
};

function ComponentPlayground({ stageKey, controls, children }: ComponentPlaygroundProps) {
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

            {controls}
        </div>
    );
}

export default ComponentPlayground;
