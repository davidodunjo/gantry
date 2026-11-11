import { createFileRoute } from "@tanstack/react-router";
import { HomeLine, SlashDivider } from "@untitledui/icons";
import { useState } from "react";
import BreadcrumbExamples from "@/components/component-examples/BreadcrumbExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    Breadcrumb,
    BreadcrumbEllipsis,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const separatorOptions = ["chevron", "slash"] as const;
const lengthOptions = ["full", "collapsed"] as const;
const startOptions = ["icon", "text"] as const;

export const Route = createFileRoute("/_docs/components/breadcrumb")({
    component: BreadcrumbPageRoute,
});

function BreadcrumbPageRoute() {
    const [separator, setSeparator] = useState<(typeof separatorOptions)[number]>("chevron");
    const [length, setLength] = useState<(typeof lengthOptions)[number]>("full");
    const [start, setStart] = useState<(typeof startOptions)[number]>("icon");
    const isCollapsed = length === "collapsed";
    const separatorNode =
        separator === "slash" ? (
            <BreadcrumbSeparator>
                <SlashDivider />
            </BreadcrumbSeparator>
        ) : (
            <BreadcrumbSeparator />
        );
    const separatorCode =
        separator === "slash"
            ? "<BreadcrumbSeparator><SlashDivider /></BreadcrumbSeparator>"
            : "<BreadcrumbSeparator />";
    const homeCode =
        start === "icon"
            ? '<BreadcrumbLink href="/" aria-label="Home"><HomeLine /></BreadcrumbLink>'
            : '<BreadcrumbLink href="/">Home</BreadcrumbLink>';
    const middleCode = isCollapsed
        ? "<BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>"
        : '<BreadcrumbItem><BreadcrumbLink href="/settings">Settings</BreadcrumbLink></BreadcrumbItem>';

    return (
        <ComponentPage
            name="Breadcrumb"
            description="Shows where a page sits in the site."
            examples={<BreadcrumbExamples />}
        >
            <ComponentPlayground
                code={`<Breadcrumb><BreadcrumbList><BreadcrumbItem>${homeCode}</BreadcrumbItem>${separatorCode}${middleCode}${separatorCode}<BreadcrumbItem><BreadcrumbPage>Team</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Separator"
                            options={separatorOptions}
                            value={separator}
                            onChange={setSeparator}
                        />
                        <PlaygroundControl
                            label="Length"
                            options={lengthOptions}
                            value={length}
                            onChange={setLength}
                        />
                        <PlaygroundControl
                            label="Start"
                            options={startOptions}
                            value={start}
                            onChange={setStart}
                        />
                    </>
                }
            >
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            {start === "icon" ? (
                                <BreadcrumbLink href="#home" aria-label="Home">
                                    <HomeLine />
                                </BreadcrumbLink>
                            ) : (
                                <BreadcrumbLink href="#home">Home</BreadcrumbLink>
                            )}
                        </BreadcrumbItem>
                        {separatorNode}
                        <BreadcrumbItem>
                            {isCollapsed ? (
                                <BreadcrumbEllipsis />
                            ) : (
                                <BreadcrumbLink href="#settings">Settings</BreadcrumbLink>
                            )}
                        </BreadcrumbItem>
                        {separatorNode}
                        <BreadcrumbItem>
                            <BreadcrumbPage>Team</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </ComponentPlayground>
        </ComponentPage>
    );
}
