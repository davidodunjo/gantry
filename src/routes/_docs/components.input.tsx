import { inputSizeNames } from "@registry/styles/input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import InputDemoPreview from "@/components/input-demo/InputDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/input")({ component: InputPage });

function InputPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: inputSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Input"
            description="Enters a single line of text, such as a name, an email address or a search."
            playground={playground}
        >
            <InputDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
