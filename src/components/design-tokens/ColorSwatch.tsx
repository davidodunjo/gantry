import { cn } from "cn";

type ColorSwatchProps = {
    name: string;
    utility: string;
    usage: string;
    value: string | undefined;
    swatchClassName: string;
};

function ColorSwatch({ name, utility, usage, value, swatchClassName }: ColorSwatchProps) {
    return (
        <div className="flex min-w-0 flex-col gap-3">
            <div
                className={cn(
                    "h-16 rounded-xl ring-1 ring-foreground/10 ring-inset",
                    swatchClassName,
                )}
            />
            <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm font-medium text-foreground">{name}</span>
                <span className="text-xs">{usage}</span>
                <code className="mt-1 truncate font-mono text-xs text-foreground/80">
                    {utility}
                </code>
                <code className="truncate font-mono text-xs" title={value}>
                    {value || "…"}
                </code>
            </div>
        </div>
    );
}

export default ColorSwatch;
