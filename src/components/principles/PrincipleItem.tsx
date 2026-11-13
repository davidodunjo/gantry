import { motion } from "motion/react";
import { revealItemVariants } from "@/lib/revealMotion";

type PrincipleItemProps = {
    number: number;
    title: string;
    body: string;
    practices: readonly string[];
};

function PrincipleItem({ number, title, body, practices }: PrincipleItemProps) {
    return (
        <motion.li
            variants={revealItemVariants}
            className="grid gap-x-6 gap-y-3 border-t border-border py-8 sm:grid-cols-[2.5rem_1fr]"
        >
            <span className="font-mono text-sm text-foreground/40 tabular-nums">
                {String(number).padStart(2, "0")}
            </span>

            <div className="flex min-w-0 flex-col gap-3">
                <h2 className="text-xl tracking-[-0.02em] text-balance text-foreground">{title}</h2>
                <p className="text-pretty">{body}</p>

                <ul className="mt-1 flex flex-col gap-1.5 text-sm">
                    {practices.map((practice) => (
                        <li key={practice} className="flex gap-2.5">
                            <span className="mt-2 size-1 shrink-0 rounded-full bg-foreground/40" />
                            <span className="text-pretty">{practice}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </motion.li>
    );
}

export default PrincipleItem;
