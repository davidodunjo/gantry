import { createFileRoute } from "@tanstack/react-router";
import { Image01 } from "@untitledui/icons";
import { useState } from "react";
import AspectRatioExamples from "@/components/component-examples/AspectRatioExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const ratioOptions = ["16:9", "21:9", "4:3", "1:1"] as const;
const ratioValues = {
    "16:9": { code: "16 / 9", value: 16 / 9 },
    "21:9": { code: "21 / 9", value: 21 / 9 },
    "4:3": { code: "4 / 3", value: 4 / 3 },
    "1:1": { code: "1", value: 1 },
};

export const Route = createFileRoute("/_docs/components/aspect-ratio")({
    component: AspectRatioPage,
});

function AspectRatioPage() {
    const [ratio, setRatio] = useState<(typeof ratioOptions)[number]>("16:9");

    return (
        <ComponentPage
            examples={<AspectRatioExamples />}
            name="Aspect Ratio"
            description="Holds content to a set width and height ratio."
        >
            <ComponentPlayground
                tall
                code={`<AspectRatio ratio={${ratioValues[ratio].code}} className="grid w-80 max-w-full place-items-center rounded-xl bg-accent"><Image01 className="size-8 text-foreground/40" /></AspectRatio>`}
                controls={
                    <PlaygroundControl
                        label="Ratio"
                        options={ratioOptions}
                        value={ratio}
                        onChange={setRatio}
                    />
                }
            >
                <AspectRatio
                    ratio={ratioValues[ratio].value}
                    className="grid w-80 max-w-full place-items-center rounded-xl bg-accent"
                >
                    <Image01 className="size-8 text-foreground/40" />
                </AspectRatio>
            </ComponentPlayground>
        </ComponentPage>
    );
}
