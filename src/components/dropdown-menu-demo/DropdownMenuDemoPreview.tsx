import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as BaseDropdownMenu from "@registry/bases/base/ui/dropdown-menu";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkDropdownMenu from "@registry/bases/ui-sdk/ui/dropdown-menu";
import { ChevronDown, LogOut01, Settings01, User01, Users01 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";
import type { DropdownMenuDemo } from "@/hooks/useDropdownMenuDemo";

type DropdownMenuDemoPreviewProps = { demo: DropdownMenuDemo; base: ComponentBase };

function DropdownMenuDemoPreview({ demo, base }: DropdownMenuDemoPreviewProps) {
    const {
        DropdownMenu,
        DropdownMenuCheckboxItem,
        DropdownMenuContent,
        DropdownMenuGroup,
        DropdownMenuItem,
        DropdownMenuLabel,
        DropdownMenuRadioGroup,
        DropdownMenuRadioItem,
        DropdownMenuSeparator,
        DropdownMenuShortcut,
        DropdownMenuSub,
        DropdownMenuSubContent,
        DropdownMenuSubTrigger,
        DropdownMenuTrigger,
    } = base === "base" ? BaseDropdownMenu : UiSdkDropdownMenu;
    const Button = base === "base" ? BaseButton : UiSdkButton;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
                Options
                <ChevronDown data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                {demo.content === "actions" && (
                    <>
                        <DropdownMenuGroup>
                            <DropdownMenuItem>
                                <User01 />
                                View profile
                                <DropdownMenuShortcut>⌘K→P</DropdownMenuShortcut>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Settings01 />
                                Settings
                                <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                            </DropdownMenuItem>
                            <DropdownMenuSub>
                                <DropdownMenuSubTrigger>
                                    <Users01 />
                                    Team
                                </DropdownMenuSubTrigger>
                                <DropdownMenuSubContent>
                                    <DropdownMenuItem>Invite members</DropdownMenuItem>
                                    <DropdownMenuItem>Manage roles</DropdownMenuItem>
                                    <DropdownMenuItem disabled>Billing</DropdownMenuItem>
                                </DropdownMenuSubContent>
                            </DropdownMenuSub>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <LogOut01 />
                            Log out
                            <DropdownMenuShortcut>⌥⇧Q</DropdownMenuShortcut>
                        </DropdownMenuItem>
                    </>
                )}
                {demo.content === "checkboxes" && (
                    <DropdownMenuGroup>
                        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                        <DropdownMenuCheckboxItem
                            checked={demo.showStatusBar}
                            onCheckedChange={demo.setShowStatusBar}
                        >
                            Status bar
                        </DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem
                            checked={demo.showActivity}
                            onCheckedChange={demo.setShowActivity}
                        >
                            Activity bar
                        </DropdownMenuCheckboxItem>
                    </DropdownMenuGroup>
                )}
                {demo.content === "radios" && (
                    <DropdownMenuGroup>
                        <DropdownMenuLabel>Panel position</DropdownMenuLabel>
                        <DropdownMenuRadioGroup
                            value={demo.position}
                            onValueChange={(value) => demo.setPosition(String(value))}
                        >
                            <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
                            <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
                        </DropdownMenuRadioGroup>
                    </DropdownMenuGroup>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export default DropdownMenuDemoPreview;
