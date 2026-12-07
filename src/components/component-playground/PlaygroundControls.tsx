import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import type { Playground } from "@/hooks/usePlayground";
import { cn } from "@/lib/utils";

type PlaygroundControlsProps = { playground: Playground; className?: string };

function formatControlLabel(name: string) {
    const words = name.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`);

    return `${words[0].toUpperCase()}${words.slice(1)}`;
}

function PlaygroundControls({ playground, className }: PlaygroundControlsProps) {
    return (
        <div className={cn("flex flex-wrap gap-x-5 gap-y-4", className)}>
            {Object.entries(playground.options).map(([name, option]) => (
                <PlaygroundControl
                    key={name}
                    label={formatControlLabel(name)}
                    options={option.options}
                    value={playground.values[name]}
                    onChange={(value) => playground.setValue(name, value)}
                />
            ))}
        </div>
    );
}

export default PlaygroundControls;
