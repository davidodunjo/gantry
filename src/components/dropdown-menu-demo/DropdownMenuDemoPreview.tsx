import * as BaseButton from "@registry/bases/base/ui/button";
import * as BaseDropdownMenu from "@registry/bases/base/ui/dropdown-menu";
import * as UiSdkButton from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkDropdownMenu from "@registry/bases/ui-sdk/ui/dropdown-menu";
import { ChevronDown, LogOut01, Settings01, User01, Users01 } from "@untitledui/icons";
import { useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const dropdownMenuDemoContents = ["actions", "checkboxes", "radios"] as const;

type DropdownMenuDemoPreviewProps = {
    base: ComponentBase;
    content: (typeof dropdownMenuDemoContents)[number];
};

function DropdownMenuDemoPreview({ base, content }: DropdownMenuDemoPreviewProps) {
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
    const { Button } = base === "base" ? BaseButton : UiSdkButton;
    const [showStatusBar, setShowStatusBar] = useState(true);
    const [showActivityBar, setShowActivityBar] = useState(false);
    const [panelPosition, setPanelPosition] = useState("bottom");

    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
                Options
                <ChevronDown data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                {content === "actions" && (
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
                {content === "checkboxes" && (
                    <DropdownMenuGroup>
                        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                        <DropdownMenuCheckboxItem
                            checked={showStatusBar}
                            onCheckedChange={setShowStatusBar}
                        >
                            Status bar
                        </DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem
                            checked={showActivityBar}
                            onCheckedChange={setShowActivityBar}
                        >
                            Activity bar
                        </DropdownMenuCheckboxItem>
                    </DropdownMenuGroup>
                )}
                {content === "radios" && (
                    <DropdownMenuGroup>
                        <DropdownMenuLabel>Panel position</DropdownMenuLabel>
                        <DropdownMenuRadioGroup
                            value={panelPosition}
                            onValueChange={(value) => setPanelPosition(String(value))}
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
