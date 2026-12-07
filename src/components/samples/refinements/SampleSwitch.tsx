import { cn } from "@/lib/utils";

type SampleSwitchProps = {
    label: string;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
};

// A small on/off switch, so each sample can compare the refinement with the plain default.
function SampleSwitch({ label, checked, onCheckedChange }: SampleSwitchProps) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onCheckedChange(!checked)}
            className="group flex cursor-pointer items-center gap-2 rounded-md text-sm text-muted-foreground outline-ring focus-visible:outline-2 focus-visible:outline-offset-2"
        >
            <span
                className={cn(
                    "relative h-4 w-7 shrink-0 rounded-full transition-colors duration-150 ease-out",
                    checked ? "bg-primary" : "bg-input",
                )}
            >
                <span
                    className={cn(
                        "absolute top-0.5 left-0.5 size-3 rounded-full bg-background shadow-xs transition-transform duration-150 ease-out",
                        checked && "translate-x-3",
                    )}
                />
            </span>
            {label}
        </button>
    );
}

export default SampleSwitch;
