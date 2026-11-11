import { motion } from "motion/react";

type PlaygroundControlProps<Option extends string> = {
    label: string;
    options: readonly Option[];
    value: Option;
    onChange: (option: Option) => void;
};

function PlaygroundControl<Option extends string>({
    label,
    options,
    value,
    onChange,
}: PlaygroundControlProps<Option>) {
    return (
        <div role="group" aria-label={label} className="flex items-start gap-3">
            <p className="w-20 shrink-0 pt-1 text-[13px] text-muted-foreground">{label}</p>

            <div className="flex flex-wrap gap-0.5">
                {options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        aria-pressed={value === option}
                        onClick={() => onChange(option)}
                        className="relative h-7 rounded-lg px-3 text-[13px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:text-foreground"
                    >
                        {value === option && (
                            <motion.span
                                layoutId={`playground-${label}`}
                                className="absolute inset-0 rounded-lg bg-accent"
                                transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                            />
                        )}
                        <span className="relative">{option}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default PlaygroundControl;
