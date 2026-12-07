import { createFileRoute } from "@tanstack/react-router";
import BreadcrumbDemoPreview, {
    breadcrumbDemoContents,
    breadcrumbDemoSeparators,
} from "@/components/breadcrumb-demo/BreadcrumbDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/breadcrumb")({
    component: BreadcrumbPage,
});

function BreadcrumbPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        separator: { options: breadcrumbDemoSeparators, initial: "chevron" },
        content: { options: breadcrumbDemoContents, initial: "text" },
    });

    return (
        <ComponentPage
            name="Breadcrumb"
            description="Shows where the current page sits in the site, with links back up."
            playground={playground}
        >
            <BreadcrumbDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
