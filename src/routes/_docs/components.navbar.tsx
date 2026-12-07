import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import NavbarDemoPreview, {
    navbarDemoSecondRows,
} from "@/components/navbar-demo/NavbarDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/navbar")({ component: NavbarPage });

function NavbarPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        secondRow: { options: navbarDemoSecondRows, initial: "none" },
    });

    return (
        <ComponentPage
            name="Navbar"
            description="The top bar of an app: a brand, the main links and icon actions, with an optional second row."
            playground={playground}
        >
            <NavbarDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
