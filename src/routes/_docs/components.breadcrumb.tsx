import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import BreadcrumbDemoPreview, {
    breadcrumbDemoContents,
    breadcrumbDemoSeparators,
} from "@/components/breadcrumb-demo/BreadcrumbDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/breadcrumb")({
    validateSearch: validateBaseSearch,
    component: BreadcrumbPage,
});

function BreadcrumbPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [separator, setSeparator] =
        useState<(typeof breadcrumbDemoSeparators)[number]>("chevron");
    const [content, setContent] = useState<(typeof breadcrumbDemoContents)[number]>("text");

    return (
        <ComponentPage
            name="Breadcrumb"
            description="Shows where the current page sits in the site, with links back up."
        >
            <ComponentPlayground
                stageKey={`${base}-${separator}-${content}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Separator"
                            options={breadcrumbDemoSeparators}
                            value={separator}
                            onChange={setSeparator}
                        />
                        <PlaygroundControl
                            label="Content"
                            options={breadcrumbDemoContents}
                            value={content}
                            onChange={setContent}
                        />
                    </div>
                }
            >
                <BreadcrumbDemoPreview base={base} separator={separator} content={content} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
