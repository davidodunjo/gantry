import { createFileRoute } from "@tanstack/react-router";
import CommandDemoPreview from "@/components/command-demo/CommandDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";

export const Route = createFileRoute("/_docs/components/command")({ component: CommandPage });

function CommandPage() {
    const base = useComponentBase();

    return (
        <ComponentPage
            name="Command"
            description="A search palette over a list of actions; type to filter, arrow keys to move, Enter to run."
        >
            <CommandDemoPreview base={base} />
        </ComponentPage>
    );
}
