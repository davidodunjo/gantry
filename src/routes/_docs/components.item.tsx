import { createFileRoute } from "@tanstack/react-router";
import { ShieldTick } from "@untitledui/icons";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from "@/components/ui/item";

const variantOptions = ["default", "outline", "muted"] as const;
const sizeOptions = ["default", "md", "lg"] as const;
const mediaOptions = ["image", "icon", "none"] as const;

const contentByMedia = {
    image: { title: "Olivia Rhye", description: "olivia@untitledui.com", action: "View" },
    icon: { title: "Two-step login", description: "Asks for a code at sign in.", action: "Enable" },
    none: { title: "Weekly digest", description: "A summary every Monday.", action: "Manage" },
} as const;

export const Route = createFileRoute("/_docs/components/item")({ component: ItemPage });

function ItemPage() {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("outline");
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [media, setMedia] = useState<(typeof mediaOptions)[number]>("image");
    const { title, description, action } = contentByMedia[media];
    const itemProps = `${variant === "default" ? "" : ` variant="${variant}"`}${size === "default" ? "" : ` size="${size}"`}`;
    const mediaCode = {
        image: '<ItemMedia variant="image"><img src="/avatar.svg" alt="" /></ItemMedia>',
        icon: '<ItemMedia variant="icon"><ShieldTick /></ItemMedia>',
        none: "",
    }[media];

    return (
        <ComponentPage name="Item" description="Lays out a row of media, text and actions.">
            <ComponentPlayground
                code={`<Item${itemProps} className="w-96 max-w-full">${mediaCode}<ItemContent><ItemTitle>${title}</ItemTitle><ItemDescription>${description}</ItemDescription></ItemContent><ItemActions><Button variant="outline" size="xs">${action}</Button></ItemActions></Item>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Variant"
                            options={variantOptions}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Media"
                            options={mediaOptions}
                            value={media}
                            onChange={setMedia}
                        />
                    </>
                }
            >
                <Item variant={variant} size={size} className="w-96 max-w-full">
                    {media === "image" && (
                        <ItemMedia variant="image">
                            <img src="/avatar.svg" alt="" />
                        </ItemMedia>
                    )}
                    {media === "icon" && (
                        <ItemMedia variant="icon">
                            <ShieldTick />
                        </ItemMedia>
                    )}
                    <ItemContent>
                        <ItemTitle>{title}</ItemTitle>
                        <ItemDescription>{description}</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                        <Button variant="outline" size="xs">
                            {action}
                        </Button>
                    </ItemActions>
                </Item>
            </ComponentPlayground>
        </ComponentPage>
    );
}
