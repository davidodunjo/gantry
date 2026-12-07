import { type AvatarSize, avatarSizeNames } from "@registry/styles/avatar";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import AvatarDemoPreview, {
    avatarDemoContents,
    avatarDemoLayouts,
    avatarDemoStatuses,
} from "@/components/avatar-demo/AvatarDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/avatar")({
    validateSearch: validateBaseSearch,
    component: AvatarPage,
});

function AvatarPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [size, setSize] = useState<AvatarSize>("md");
    const [content, setContent] = useState<(typeof avatarDemoContents)[number]>("photo");
    const [status, setStatus] = useState<(typeof avatarDemoStatuses)[number]>("online");
    const [layout, setLayout] = useState<(typeof avatarDemoLayouts)[number]>("single");

    return (
        <ComponentPage
            name="Avatar"
            description="Shows a person or team as a photo, with initials or an icon until it loads."
        >
            <ComponentPlayground
                stageKey={`${base}-${size}-${content}-${status}-${layout}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Size"
                            options={avatarSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Content"
                            options={avatarDemoContents}
                            value={content}
                            onChange={setContent}
                        />
                        <PlaygroundControl
                            label="Status"
                            options={avatarDemoStatuses}
                            value={status}
                            onChange={setStatus}
                        />
                        <PlaygroundControl
                            label="Layout"
                            options={avatarDemoLayouts}
                            value={layout}
                            onChange={setLayout}
                        />
                    </div>
                }
            >
                <AvatarDemoPreview
                    base={base}
                    size={size}
                    content={content}
                    status={status}
                    layout={layout}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
