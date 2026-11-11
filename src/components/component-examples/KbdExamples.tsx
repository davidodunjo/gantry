import { Edit05, SearchLg, Trash01 } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

function KbdExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Search field" className="p-4 sm:p-6">
                    <InputGroup className="max-w-sm">
                        <InputGroupInput placeholder="Search" aria-label="Search" />
                        <InputGroupAddon>
                            <SearchLg />
                        </InputGroupAddon>
                        <InputGroupAddon align="inline-end">
                            <KbdGroup>
                                <Kbd>⌘</Kbd>
                                <Kbd>K</Kbd>
                            </KbdGroup>
                        </InputGroupAddon>
                    </InputGroup>
                </ShowcaseTile>

                <ShowcaseTile label="Menu shortcuts" className="p-4 sm:p-6">
                    <DropdownMenu>
                        <DropdownMenuTrigger render={<Button variant="outline" />}>
                            Actions
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-52">
                            <DropdownMenuItem>
                                <Edit05 />
                                Rename
                                <Kbd className="ms-auto">R</Kbd>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Trash01 />
                                Delete
                                <KbdGroup className="ms-auto">
                                    <Kbd>⌘</Kbd>
                                    <Kbd>⌫</Kbd>
                                </KbdGroup>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </ShowcaseTile>

                <ShowcaseTile label="In a tooltip" className="p-4 sm:p-6">
                    <Tooltip>
                        <TooltipTrigger render={<Button variant="outline" />}>Save</TooltipTrigger>
                        <TooltipContent className="flex-row items-center gap-2">
                            Save draft
                            <KbdGroup>
                                <Kbd>⌘</Kbd>
                                <Kbd>S</Kbd>
                            </KbdGroup>
                        </TooltipContent>
                    </Tooltip>
                </ShowcaseTile>

                <ShowcaseTile label="Inline hint" className="p-4 sm:p-6">
                    <p className="text-center text-sm text-muted-foreground">
                        Press <Kbd>Enter</Kbd> to send, or{" "}
                        <KbdGroup>
                            <Kbd>⇧</Kbd>
                            <Kbd>Enter</Kbd>
                        </KbdGroup>{" "}
                        for a new line.
                    </p>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default KbdExamples;
