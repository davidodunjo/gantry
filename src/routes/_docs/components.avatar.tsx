import { createFileRoute } from "@tanstack/react-router";
import { User01 } from "@untitledui/icons";
import { useState } from "react";
import AvatarExamples from "@/components/component-examples/AvatarExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarGroup,
    AvatarGroupCount,
    AvatarImage,
} from "@/components/ui/avatar";

const sizeOptions = ["default", "md", "lg", "xl", "2xl", "3xl"] as const;
const contentOptions = ["image", "initials", "icon"] as const;
const badgeOptions = ["no", "yes"] as const;
const layoutOptions = ["single", "label", "group"] as const;
const labelCode =
    '<div><p className="text-sm font-medium text-foreground">Olivia Rhye</p><p className="text-sm text-muted-foreground">olivia@example.com</p></div>';

export const Route = createFileRoute("/_docs/components/avatar")({ component: AvatarPage });

function AvatarPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("xl");
    const [content, setContent] = useState<(typeof contentOptions)[number]>("image");
    const [badge, setBadge] = useState<(typeof badgeOptions)[number]>("no");
    const [layout, setLayout] = useState<(typeof layoutOptions)[number]>("single");
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const contentCode = {
        image: '<AvatarImage src="/avatar.svg" alt="Olivia Rhye" /><AvatarFallback>OR</AvatarFallback>',
        initials: "<AvatarFallback>OR</AvatarFallback>",
        icon: "<AvatarFallback><User01 /></AvatarFallback>",
    }[content];
    const badgeCode = badge === "yes" ? "<AvatarBadge />" : "";
    const avatarCode = `<Avatar${sizeProp}>${contentCode}${badgeCode}</Avatar>`;
    const code = {
        single: avatarCode,
        label: `<div className="flex items-center gap-3">${avatarCode}${labelCode}</div>`,
        group: `<AvatarGroup>${avatarCode}${avatarCode}${avatarCode}<AvatarGroupCount>+5</AvatarGroupCount></AvatarGroup>`,
    }[layout];
    const avatar = (
        <Avatar size={size}>
            {content === "image" && <AvatarImage src="/avatar.svg" alt="Olivia Rhye" />}
            <AvatarFallback>{content === "icon" ? <User01 /> : "OR"}</AvatarFallback>
            {badge === "yes" && <AvatarBadge />}
        </Avatar>
    );
    const stage = {
        single: avatar,
        label: (
            <div className="flex items-center gap-3">
                {avatar}
                <div>
                    <p className="text-sm font-medium text-foreground">Olivia Rhye</p>
                    <p className="text-sm text-muted-foreground">olivia@example.com</p>
                </div>
            </div>
        ),
        group: (
            <AvatarGroup>
                {avatar}
                {avatar}
                {avatar}
                <AvatarGroupCount>+5</AvatarGroupCount>
            </AvatarGroup>
        ),
    }[layout];

    return (
        <ComponentPage
            examples={<AvatarExamples />}
            name="Avatar"
            description="Shows a person as an image, initials or an icon."
        >
            <ComponentPlayground
                code={code}
                controls={
                    <>
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Content"
                            options={contentOptions}
                            value={content}
                            onChange={setContent}
                        />
                        <PlaygroundControl
                            label="Badge"
                            options={badgeOptions}
                            value={badge}
                            onChange={setBadge}
                        />
                        <PlaygroundControl
                            label="Layout"
                            options={layoutOptions}
                            value={layout}
                            onChange={setLayout}
                        />
                    </>
                }
            >
                {stage}
            </ComponentPlayground>
        </ComponentPage>
    );
}
