import { ChevronDown, ChevronLeft, ChevronRight, Copy01, Plus } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui/button-group";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function ButtonGroupExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Split action" className="p-4 sm:p-6">
                    <ButtonGroup>
                        <Button>
                            <Plus data-icon="inline-start" />
                            New project
                        </Button>
                        <ButtonGroupSeparator className="bg-primary-foreground/25" />
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                render={<Button size="icon" aria-label="More create options" />}
                            >
                                <ChevronDown />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48">
                                <DropdownMenuItem>From a template</DropdownMenuItem>
                                <DropdownMenuItem>Import from file</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </ButtonGroup>
                </ShowcaseTile>

                <ShowcaseTile label="Record pager" className="p-4 sm:p-6">
                    <div className="flex w-full flex-wrap items-center justify-between gap-3">
                        <p className="text-sm text-muted-foreground">Invoice 4 of 28</p>

                        <div className="flex gap-3">
                            <Button variant="outline">
                                <Copy01 data-icon="inline-start" />
                                Duplicate
                            </Button>
                            <ButtonGroup>
                                <Button variant="outline" size="icon" aria-label="Previous invoice">
                                    <ChevronLeft />
                                </Button>
                                <Button variant="outline" size="icon" aria-label="Next invoice">
                                    <ChevronRight />
                                </Button>
                            </ButtonGroup>
                        </div>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default ButtonGroupExamples;
