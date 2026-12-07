import {
    BadgeGroup as BaseBadgeGroup,
    BadgeGroupAddon as BaseBadgeGroupAddon,
    BadgeGroupArrow as BaseBadgeGroupArrow,
} from "@registry/bases/base/ui/badge-group";
import {
    BadgeGroup as UiSdkBadgeGroup,
    BadgeGroupAddon as UiSdkBadgeGroupAddon,
    BadgeGroupArrow as UiSdkBadgeGroupArrow,
} from "@registry/bases/ui-sdk/ui/badge-group";
import type {
    badgeGroupAlignNames,
    badgeGroupSizeNames,
    badgeGroupVariantNames,
} from "@registry/styles/badge-group";
import { ArrowRight } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

type BadgeGroupDemoPreviewProps = {
    base: ComponentBase;
    variant: (typeof badgeGroupVariantNames)[number];
    size: (typeof badgeGroupSizeNames)[number];
    align: (typeof badgeGroupAlignNames)[number];
};

function BadgeGroupDemoPreview({ base, variant, size, align }: BadgeGroupDemoPreviewProps) {
    const isBase = base === "base";
    const BadgeGroup = isBase ? BaseBadgeGroup : UiSdkBadgeGroup;
    const BadgeGroupAddon = isBase ? BaseBadgeGroupAddon : UiSdkBadgeGroupAddon;
    const BadgeGroupArrow = isBase ? BaseBadgeGroupArrow : UiSdkBadgeGroupArrow;

    if (align === "trailing") {
        return (
            <BadgeGroup variant={variant} size={size} align={align}>
                Check out the dashboard
                <BadgeGroupAddon>
                    New
                    <ArrowRight />
                </BadgeGroupAddon>
            </BadgeGroup>
        );
    }

    return (
        <BadgeGroup variant={variant} size={size} align={align}>
            <BadgeGroupAddon>New</BadgeGroupAddon>
            Check out the dashboard
            <BadgeGroupArrow />
        </BadgeGroup>
    );
}

export default BadgeGroupDemoPreview;
