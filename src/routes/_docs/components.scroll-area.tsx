import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const orientationOptions = ["vertical", "horizontal"] as const;
const releases = ["v2.4.0", "v2.3.2", "v2.3.1", "v2.3.0", "v2.2.0", "v2.1.1", "v2.1.0", "v2.0.0"];
const tiles = ["Inbox", "Drafts", "Sent", "Archive", "Spam", "Trash"];
const frameClassName = "rounded-xl ring-1 ring-border ring-inset";
const releaseClassName = "py-1.5 text-sm";
const tileClassName = "grid size-24 shrink-0 place-items-center rounded-lg bg-accent text-sm";

export const Route = createFileRoute("/_docs/components/scroll-area")({
    component: ScrollAreaPage,
});

function ScrollAreaPage() {
    const [orientation, setOrientation] = useState<(typeof orientationOptions)[number]>("vertical");
    const verticalCode = `<ScrollArea className="h-48 w-48 ${frameClassName}"><div className="px-4 py-2">${releases.map((release) => `<p className="${releaseClassName}">${release}</p>`).join("")}</div></ScrollArea>`;
    const horizontalCode = `<ScrollArea className="w-72 max-w-full ${frameClassName}"><div className="flex w-max gap-3 p-3">${tiles.map((tile) => `<div className="${tileClassName}">${tile}</div>`).join("")}</div><ScrollBar orientation="horizontal" /></ScrollArea>`;

    return (
        <ComponentPage name="Scroll Area" description="Scrolls content with a matching scrollbar.">
            <ComponentPlayground
                code={orientation === "vertical" ? verticalCode : horizontalCode}
                controls={
                    <PlaygroundControl
                        label="Orientation"
                        options={orientationOptions}
                        value={orientation}
                        onChange={setOrientation}
                    />
                }
            >
                {orientation === "vertical" ? (
                    <ScrollArea className={`h-48 w-48 ${frameClassName}`}>
                        <div className="px-4 py-2">
                            {releases.map((release) => (
                                <p key={release} className={releaseClassName}>
                                    {release}
                                </p>
                            ))}
                        </div>
                    </ScrollArea>
                ) : (
                    <ScrollArea className={`w-72 max-w-full ${frameClassName}`}>
                        <div className="flex w-max gap-3 p-3">
                            {tiles.map((tile) => (
                                <div key={tile} className={tileClassName}>
                                    {tile}
                                </div>
                            ))}
                        </div>
                        <ScrollBar orientation="horizontal" />
                    </ScrollArea>
                )}
            </ComponentPlayground>
        </ComponentPage>
    );
}
