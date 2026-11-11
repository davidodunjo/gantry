import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import KbdExamples from "@/components/component-examples/KbdExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

const shortcutOptions = ["search", "save", "palette", "escape"] as const;
const shortcutKeys = {
    search: ["⌘", "K"],
    save: ["⌘", "S"],
    palette: ["⇧", "⌘", "P"],
    escape: ["Esc"],
};

export const Route = createFileRoute("/_docs/components/kbd")({ component: KbdPage });

function KbdPage() {
    const [shortcut, setShortcut] = useState<(typeof shortcutOptions)[number]>("search");
    const keys = shortcutKeys[shortcut];
    const keysCode = keys.map((keyName) => `<Kbd>${keyName}</Kbd>`).join("");

    return (
        <ComponentPage
            examples={<KbdExamples />}
            name="Kbd"
            description="Shows a key or a keyboard shortcut."
        >
            <ComponentPlayground
                code={keys.length > 1 ? `<KbdGroup>${keysCode}</KbdGroup>` : keysCode}
                controls={
                    <PlaygroundControl
                        label="Shortcut"
                        options={shortcutOptions}
                        value={shortcut}
                        onChange={setShortcut}
                    />
                }
            >
                <KbdGroup>
                    {keys.map((keyName) => (
                        <Kbd key={keyName}>{keyName}</Kbd>
                    ))}
                </KbdGroup>
            </ComponentPlayground>
        </ComponentPage>
    );
}
