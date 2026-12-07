import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import MenubarDemoPreview from "@/components/menubar-demo/MenubarDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";

export const Route = createFileRoute("/_docs/components/menubar")({ component: MenubarPage });

function MenubarPage() {
    const base = useComponentBase();

    return (
        <ComponentPage
            name="Menubar"
            description="A row of menus for an app's commands, like a desktop app's File and Edit menus."
        >
            <MenubarDemoPreview base={base} />
        </ComponentPage>
    );
}
