import { createFileRoute } from "@tanstack/react-router";
import CommandDemoPreview from "@/components/command-demo/CommandDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/command")({
    validateSearch: validateBaseSearch,
    component: CommandPage,
});

function CommandPage() {
    const { base = "ui-sdk" } = Route.useSearch();

    return (
        <ComponentPage
            name="Command"
            description="A search palette over a list of actions; type to filter, arrow keys to move, Enter to run."
        >
            <ComponentPlayground stageKey={base} controls={null}>
                <CommandDemoPreview base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
