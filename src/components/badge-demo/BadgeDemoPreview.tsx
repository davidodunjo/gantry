import { Badge as BaseBadge, BadgeDot as BaseBadgeDot } from "@registry/bases/base/ui/badge";
import { Badge as UiSdkBadge, BadgeDot as UiSdkBadgeDot } from "@registry/bases/ui-sdk/ui/badge";
import type { badgeVariants } from "@registry/styles/badge";
import { ArrowRight, Plus } from "@untitledui/icons";
import type { VariantProps } from "class-variance-authority";
import type { ComponentBase } from "@/configs/componentBases";

export const badgeDemoContents = ["text", "dot", "icon start", "icon end"] as const;

type BadgeDemoPreviewProps = {
    base: ComponentBase;
    variant: NonNullable<VariantProps<typeof badgeVariants>["variant"]>;
    size: NonNullable<VariantProps<typeof badgeVariants>["size"]>;
    shape: NonNullable<VariantProps<typeof badgeVariants>["shape"]>;
    content: (typeof badgeDemoContents)[number];
};

function BadgeDemoPreview({ base, variant, size, shape, content }: BadgeDemoPreviewProps) {
    const isBase = base === "base";
    const Badge = isBase ? BaseBadge : UiSdkBadge;
    const BadgeDot = isBase ? BaseBadgeDot : UiSdkBadgeDot;

    return (
        <Badge variant={variant} size={size} shape={shape}>
            {content === "dot" && <BadgeDot variant={variant} className="me-0.5" />}
            {content === "icon start" && <Plus data-icon="inline-start" />}
            Label
            {content === "icon end" && <ArrowRight data-icon="inline-end" />}
        </Badge>
    );
}

export default BadgeDemoPreview;
