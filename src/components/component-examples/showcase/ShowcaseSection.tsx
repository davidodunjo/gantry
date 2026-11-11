import { motion } from "motion/react";
import type { ReactNode } from "react";

type ShowcaseSectionProps = {
    title: string;
    caption?: string;
    children: ReactNode;
};

function ShowcaseSection({ title, caption, children }: ShowcaseSectionProps) {
    return (
        <motion.section
            className="mt-14 sm:mt-16"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <h2 className="text-xl leading-tight tracking-[-0.02em] text-foreground">{title}</h2>

            {caption && <p className="mt-1 text-sm">{caption}</p>}

            <div className="mt-4">{children}</div>
        </motion.section>
    );
}

export default ShowcaseSection;
