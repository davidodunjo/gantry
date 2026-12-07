import { Check, Cloud01, Monitor01 } from "@untitledui/icons";
import SampleSection from "@/components/samples/duet/SampleSection";
import { cn } from "@/lib/utils";

const options = [
    { id: "local", name: "This computer", hint: "Stops when you close the app", Icon: Monitor01 },
    { id: "cloud", name: "Cloud", hint: "Keeps working when you close the app", Icon: Cloud01 },
] as const;

const selectedOption = "local";

// A name over a muted hint that says what choosing it does, never what the thing is.
function TwoLineRowsSample() {
    return (
        <SampleSection
            title="6 · Two-line rows"
            bet="A name over a short muted hint that says what choosing it does, not what the thing is."
        >
            <div className="flex w-64 flex-col gap-px rounded-lg bg-popover p-1 shadow-lg ring-1 ring-border">
                {options.map(({ id, name, hint, Icon }) => (
                    <div
                        key={id}
                        className={cn(
                            "flex items-center gap-2 rounded-md px-1.5 py-1.5",
                            id === "cloud" && "bg-accent",
                        )}
                    >
                        <Icon className="size-4 shrink-0 text-icon" />
                        <span className="flex min-w-0 flex-col">
                            <span className="text-sm leading-4 font-medium text-foreground">
                                {name}
                            </span>
                            <span className="truncate text-xs leading-4 text-muted-foreground">
                                {hint}
                            </span>
                        </span>
                        {id === selectedOption && (
                            <Check className="ms-auto size-3.5 shrink-0 text-foreground" />
                        )}
                    </div>
                ))}
            </div>
        </SampleSection>
    );
}

export default TwoLineRowsSample;
