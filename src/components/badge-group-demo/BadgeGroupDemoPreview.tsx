import * as BaseBadgeGroup from "@registry/bases/base/ui/badge-group";
import * as UiSdkBadgeGroup from "@registry/bases/ui-sdk/ui/badge-group";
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
    const { BadgeGroup, BadgeGroupAddon, BadgeGroupArrow } =
        base === "base" ? BaseBadgeGroup : UiSdkBadgeGroup;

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
