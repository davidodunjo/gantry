import { Folder, HomeLine, Plus, SlashDivider } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import {
    Breadcrumb,
    BreadcrumbEllipsis,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const hiddenFolders = ["Clients", "Acme Inc.", "2026"];

function BreadcrumbExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Page header" className="block p-4 sm:p-6">
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbLink href="#home" aria-label="Home">
                                    <HomeLine />
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbLink href="#settings">Settings</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>Team</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-2xl tracking-[-0.02em] text-foreground">Team</p>
                            <p className="text-sm text-muted-foreground">
                                Manage members and roles.
                            </p>
                        </div>
                        <Button>
                            <Plus data-icon="inline-start" />
                            Add member
                        </Button>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Collapsed file path" className="p-4 sm:p-6">
                    <Breadcrumb className="w-full">
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbLink href="#files">
                                    <Folder />
                                    Files
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        aria-label="Show hidden folders"
                                        className="cursor-pointer rounded-md transition-colors duration-feedback ease-feedback hover:text-foreground/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                    >
                                        <BreadcrumbEllipsis />
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-44">
                                        {hiddenFolders.map((hiddenFolder) => (
                                            <DropdownMenuItem key={hiddenFolder}>
                                                {hiddenFolder}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbLink href="#contracts">Contracts</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>Master agreement.pdf</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </ShowcaseTile>

                <ShowcaseTile label="Repository path" className="p-4 sm:p-6">
                    <Breadcrumb className="w-full">
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbLink href="#acme">acme</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator>
                                <SlashDivider />
                            </BreadcrumbSeparator>
                            <BreadcrumbItem>
                                <BreadcrumbLink href="#web">web</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator>
                                <SlashDivider />
                            </BreadcrumbSeparator>
                            <BreadcrumbItem>
                                <BreadcrumbPage>main</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default BreadcrumbExamples;
