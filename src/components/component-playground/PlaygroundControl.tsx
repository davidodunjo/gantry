import { motion } from "motion/react";
import { useId } from "react";

const friendlyOptionLabels: Record<string, string> = {
    xs: "Extra small",
    md: "Medium",
    lg: "Large",
    xl: "Extra large",
    "2xl": "2X large",
    "3xl": "3X large",
};

type PlaygroundControlProps<Option extends string> = {
    label: string;
    options: readonly Option[];
    value: Option;
    onChange: (option: Option) => void;
    optionLabels?: Partial<Record<Option, string>>;
};

function PlaygroundControl<Option extends string>({
    label,
    options,
    value,
    onChange,
    optionLabels,
}: PlaygroundControlProps<Option>) {
    const layoutId = useId();

    return (
        <div role="group" aria-label={label} className="max-w-full min-w-0">
            <p className="mb-1.5 ps-1 text-[13px] text-muted-foreground">{label}</p>

            <div className="flex w-fit max-w-full flex-wrap gap-0.5 rounded-xl bg-accent p-0.5">
                {options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        aria-pressed={value === option}
                        onClick={() => onChange(option)}
                        className="relative h-9 flex-auto cursor-pointer rounded-[10px] px-3 text-[13px] whitespace-nowrap text-muted-foreground transition-[color,scale] duration-feedback ease-feedback hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-press aria-pressed:text-foreground sm:h-8"
                    >
                        {value === option && (
                            <motion.span
                                layoutId={layoutId}
                                className="absolute inset-0 rounded-[10px] bg-thumb shadow-xs ring-1 ring-border ring-inset"
                                transition={{ type: "spring", bounce: 0.15, duration: 0.35 }}
                            />
                        )}
                        <span className="relative">
                            {optionLabels?.[option] ??
                                friendlyOptionLabels[option] ??
                                `${option[0].toUpperCase()}${option.slice(1).replaceAll("-", " ")}`}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default PlaygroundControl;
