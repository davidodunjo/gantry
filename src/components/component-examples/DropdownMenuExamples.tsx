import {
    ChevronDown,
    CreditCard01,
    DotsVertical,
    Edit01,
    LogOut01,
    Settings01,
    Trash01,
    User01,
} from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const fileRows = ["Brand guidelines.pdf", "Launch plan.docx"];

function DropdownMenuExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Account menu" className="p-4 sm:p-6">
                    <DropdownMenu>
                        <DropdownMenuTrigger className="flex cursor-pointer items-center gap-2.5 rounded-lg p-1.5 pe-3 text-start transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                            <Avatar size="md">
                                <AvatarImage src="/avatar.svg" alt="" />
                                <AvatarFallback>OR</AvatarFallback>
                            </Avatar>
                            <span className="text-sm font-medium text-foreground">Olivia Rhye</span>
                            <ChevronDown className="size-4 text-foreground/40" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56">
                            <DropdownMenuGroup>
                                <DropdownMenuLabel>olivia@example.com</DropdownMenuLabel>
                                <DropdownMenuItem>
                                    <User01 />
                                    Profile
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <Settings01 />
                                    Settings
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <CreditCard01 />
                                    Billing
                                </DropdownMenuItem>
                            </DropdownMenuGroup>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <LogOut01 />
                                Sign out
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </ShowcaseTile>

                <ShowcaseTile label="Row actions" className="block p-3 sm:p-5">
                    <ul className="divide-y">
                        {fileRows.map((fileRow) => (
                            <li
                                key={fileRow}
                                className="flex items-center justify-between gap-3 py-2.5"
                            >
                                <p className="truncate text-sm font-medium text-foreground">
                                    {fileRow}
                                </p>

                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        render={
                                            <Button
                                                variant="ghost"
                                                size="icon-xs"
                                                aria-label={`Actions for ${fileRow}`}
                                            />
                                        }
                                    >
                                        <DotsVertical />
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-40">
                                        <DropdownMenuItem>
                                            <Edit01 />
                                            Rename
                                        </DropdownMenuItem>
                                        <DropdownMenuItem variant="destructive">
                                            <Trash01 />
                                            Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </li>
                        ))}
                    </ul>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default DropdownMenuExamples;
