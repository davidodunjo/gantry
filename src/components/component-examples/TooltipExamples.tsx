import { Copy01, Edit01, HelpCircle, Share04, Trash01 } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { sampleTeam } from "@/configs/sampleTeam";

const toolbarActions = [
    { label: "Edit", Icon: Edit01 },
    { label: "Duplicate", Icon: Copy01 },
    { label: "Share", Icon: Share04 },
    { label: "Delete", Icon: Trash01 },
];

function TooltipExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Icon toolbar" className="p-4 sm:p-6">
                    <div className="flex gap-1 rounded-xl bg-background p-1 ring-1 ring-border ring-inset">
                        {toolbarActions.map(({ label, Icon }) => (
                            <Tooltip key={label}>
                                <TooltipTrigger
                                    render={
                                        <Button variant="ghost" size="icon" aria-label={label} />
                                    }
                                >
                                    <Icon />
                                </TooltipTrigger>
                                <TooltipContent>{label}</TooltipContent>
                            </Tooltip>
                        ))}
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Field help" className="p-4 sm:p-6">
                    <Label>
                        API key
                        <Tooltip>
                            <TooltipTrigger aria-label="About API keys">
                                <HelpCircle />
                            </TooltipTrigger>
                            <TooltipContent>Keep this secret. Rotate it yearly.</TooltipContent>
                        </Tooltip>
                    </Label>
                </ShowcaseTile>

                <ShowcaseTile label="Who is here" className="p-4 sm:p-6">
                    <AvatarGroup>
                        {sampleTeam.map((member) => (
                            <Tooltip key={member.name}>
                                <TooltipTrigger
                                    render={
                                        <Avatar size="lg" className="cursor-pointer">
                                            <AvatarFallback>{member.initials}</AvatarFallback>
                                        </Avatar>
                                    }
                                />
                                <TooltipContent>{member.name}</TooltipContent>
                            </Tooltip>
                        ))}
                    </AvatarGroup>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default TooltipExamples;
