import { Check } from "@untitledui/icons";
import SampleKeys from "@/components/samples/duet/SampleKeys";
import SampleSection from "@/components/samples/duet/SampleSection";
import { cn } from "@/lib/utils";

const models = [
    { id: "opus", name: "Opus 5.5", shortcut: "1" },
    { id: "sonnet", name: "Sonnet 5.5", shortcut: "2" },
    { id: "haiku", name: "Haiku 5.5", shortcut: "3" },
] as const;

const selectedModel = "sonnet";

// The chosen row is raised rather than tinted, and its check takes the shortcut's place.
function RaisedSelectionSample() {
    return (
        <SampleSection
            title="2 · Raised selection"
            bet="The chosen row lifts off a soft well instead of getting a tint, and its check replaces the shortcut at the far right."
        >
            <div className="w-56 rounded-lg bg-popover p-1 shadow-lg ring-1 ring-border">
                <div className="flex flex-col gap-px rounded-md bg-muted p-0.5">
                    {models.map((model) => {
                        const isSelected = model.id === selectedModel;

                        return (
                            <div
                                key={model.id}
                                className={cn(
                                    "flex h-8 items-center rounded-md px-1.5 text-sm font-medium text-secondary-foreground",
                                    isSelected && "bg-card text-foreground shadow-xs-skeuomorphic",
                                )}
                            >
                                {model.name}
                                <span className="ms-auto">
                                    {isSelected ? (
                                        <Check className="size-3.5" />
                                    ) : (
                                        <SampleKeys keys={[model.shortcut]} />
                                    )}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </SampleSection>
    );
}

export default RaisedSelectionSample;
