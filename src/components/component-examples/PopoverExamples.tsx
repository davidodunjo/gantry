import { Bell01, Copy01, Share04, FilterLines } from "@untitledui/icons";
import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Popover,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
} from "@/components/ui/popover";
import { sampleTeam } from "@/configs/sampleTeam";

const statusFilters = ["Active", "Away", "Invited"];

function PopoverExamples() {
    const [isLinkCopied, setIsLinkCopied] = useState(false);

    function handleCopyLink() {
        setIsLinkCopied(true);
        setTimeout(() => setIsLinkCopied(false), 1500);
    }

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Share link" className="p-4 sm:p-6">
                    <Popover>
                        <PopoverTrigger render={<Button variant="outline" />}>
                            <Share04 data-icon="inline-start" />
                            Share
                        </PopoverTrigger>
                        <PopoverContent className="w-80 max-w-[calc(100vw-2rem)]">
                            <PopoverHeader>
                                <PopoverTitle>Share this file</PopoverTitle>
                                <PopoverDescription>
                                    Anyone with the link can view.
                                </PopoverDescription>
                            </PopoverHeader>
                            <div className="mt-3 flex gap-2">
                                <Input
                                    readOnly
                                    aria-label="Share link"
                                    defaultValue="https://gantry.dev/f/8fa2"
                                />
                                <Button variant="outline" onClick={handleCopyLink}>
                                    <Copy01 data-icon="inline-start" />
                                    {isLinkCopied ? "Copied" : "Copy"}
                                </Button>
                            </div>
                        </PopoverContent>
                    </Popover>
                </ShowcaseTile>

                <ShowcaseTile label="Filter menu" className="p-4 sm:p-6">
                    <Popover>
                        <PopoverTrigger render={<Button variant="outline" />}>
                            <FilterLines data-icon="inline-start" />
                            Filters
                        </PopoverTrigger>
                        <PopoverContent className="w-56">
                            <PopoverTitle className="mb-3">Status</PopoverTitle>
                            <div className="grid gap-2.5">
                                {statusFilters.map((statusFilter) => (
                                    <div key={statusFilter} className="flex items-center gap-2.5">
                                        <Checkbox
                                            id={`filter-${statusFilter}`}
                                            defaultChecked={statusFilter === "Active"}
                                        />
                                        <Label htmlFor={`filter-${statusFilter}`}>
                                            {statusFilter}
                                        </Label>
                                    </div>
                                ))}
                            </div>
                        </PopoverContent>
                    </Popover>
                </ShowcaseTile>

                <ShowcaseTile label="Notifications" className="p-4 sm:p-6">
                    <Popover>
                        <PopoverTrigger
                            render={
                                <Button variant="outline" size="icon" aria-label="Notifications" />
                            }
                        >
                            <Bell01 />
                        </PopoverTrigger>
                        <PopoverContent className="w-80 max-w-[calc(100vw-2rem)]">
                            <PopoverTitle className="mb-3">Notifications</PopoverTitle>
                            <ul className="grid gap-3">
                                {sampleTeam.slice(0, 3).map((member) => (
                                    <li key={member.name} className="flex items-center gap-3">
                                        <Avatar size="md">
                                            <AvatarFallback>{member.initials}</AvatarFallback>
                                        </Avatar>
                                        <p className="text-sm text-foreground/80">
                                            <span className="font-medium text-foreground">
                                                {member.name}
                                            </span>{" "}
                                            commented on your file.
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </PopoverContent>
                    </Popover>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default PopoverExamples;
