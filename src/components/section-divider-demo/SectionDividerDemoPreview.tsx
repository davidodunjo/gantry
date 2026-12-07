import { SectionDivider as BaseSectionDivider } from "@registry/bases/base/ui/section-divider";
import { SectionDivider as UiSdkSectionDivider } from "@registry/bases/ui-sdk/ui/section-divider";
import type { ComponentBase } from "@/configs/componentBases";

export const sectionDividerDemoWidths = ["column", "narrow"] as const;

type SectionDividerDemoPreviewProps = {
    base: ComponentBase;
    width: (typeof sectionDividerDemoWidths)[number];
};

function SectionDividerDemoPreview({ base, width }: SectionDividerDemoPreviewProps) {
    const SectionDivider = base === "base" ? BaseSectionDivider : UiSdkSectionDivider;

    return (
        <div className={width === "narrow" ? "w-64" : "w-xl max-w-full"}>
            <p className="py-4 text-center text-sm font-medium text-foreground">Features</p>
            <SectionDivider />
            <p className="py-4 text-center text-sm font-medium text-foreground">Pricing</p>
        </div>
    );
}

export default SectionDividerDemoPreview;
