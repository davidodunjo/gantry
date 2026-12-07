import * as BaseBreadcrumb from "@registry/bases/base/ui/breadcrumb";
import * as UiSdkBreadcrumb from "@registry/bases/ui-sdk/ui/breadcrumb";
import { ArrowRight, ChevronRight, Home02 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

export const breadcrumbDemoSeparators = ["chevron", "arrow"] as const;
export const breadcrumbDemoContents = ["text", "home", "collapsed"] as const;

type BreadcrumbDemoPreviewProps = {
    base: ComponentBase;
    separator: (typeof breadcrumbDemoSeparators)[number];
    content: (typeof breadcrumbDemoContents)[number];
};

function BreadcrumbDemoPreview({ base, separator, content }: BreadcrumbDemoPreviewProps) {
    const {
        Breadcrumb,
        BreadcrumbEllipsis,
        BreadcrumbItem,
        BreadcrumbLink,
        BreadcrumbList,
        BreadcrumbPage,
        BreadcrumbSeparator,
    } = base === "base" ? BaseBreadcrumb : UiSdkBreadcrumb;
    const divider = (
        <BreadcrumbSeparator>
            {separator === "arrow" ? <ArrowRight /> : <ChevronRight />}
        </BreadcrumbSeparator>
    );

    return (
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink href="#" aria-label={content === "home" ? "Home" : undefined}>
                        {content === "home" ? <Home02 /> : "Home"}
                    </BreadcrumbLink>
                </BreadcrumbItem>
                {divider}
                {content === "collapsed" ? (
                    <>
                        <BreadcrumbItem>
                            <BreadcrumbEllipsis />
                        </BreadcrumbItem>
                        {divider}
                    </>
                ) : (
                    <>
                        <BreadcrumbItem>
                            <BreadcrumbLink href="#">Settings</BreadcrumbLink>
                        </BreadcrumbItem>
                        {divider}
                        <BreadcrumbItem>
                            <BreadcrumbLink href="#">Team</BreadcrumbLink>
                        </BreadcrumbItem>
                        {divider}
                    </>
                )}
                <BreadcrumbItem>
                    <BreadcrumbPage>Members</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
    );
}

export default BreadcrumbDemoPreview;
