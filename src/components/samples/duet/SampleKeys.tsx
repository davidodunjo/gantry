import { cn } from "@/lib/utils";

type SampleKeysProps = { keys: readonly string[]; isOnDark?: boolean };

// Keyboard keys as small caps, until Gantry's Kbd component exists.
function SampleKeys({ keys, isOnDark = false }: SampleKeysProps) {
    return (
        <span className="inline-flex gap-0.5">
            {keys.map((key) => (
                <kbd
                    key={key}
                    className={cn(
                        "grid h-4.5 min-w-4.5 place-items-center rounded-sm px-1 font-sans text-[11px] font-medium",
                        isOnDark
                            ? "bg-tooltip-foreground/15 text-tooltip-foreground"
                            : "bg-background text-muted-foreground ring-1 ring-border ring-inset",
                    )}
                >
                    {key}
                </kbd>
            ))}
        </span>
    );
}

export default SampleKeys;
