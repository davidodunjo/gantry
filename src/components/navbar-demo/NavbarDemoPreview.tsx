import * as BaseButton from "@registry/bases/base/ui/button";
import * as BaseNavbar from "@registry/bases/base/ui/navbar";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import * as UiSdkButton from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkNavbar from "@registry/bases/ui-sdk/ui/navbar";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import { Bell01, SearchLg, Settings01 } from "@untitledui/icons";
import { useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const navbarDemoSecondRows = ["none", "sub-navigation"] as const;

type NavbarDemoPreviewProps = {
    base: ComponentBase;
    secondRow: (typeof navbarDemoSecondRows)[number];
};

const mainItems = ["Home", "Dashboard", "Projects", "Reports"];
const subItems = ["Overview", "Activity", "Members"];
const actions = [
    { label: "Search", Icon: SearchLg },
    { label: "Settings", Icon: Settings01 },
    { label: "Notifications", Icon: Bell01 },
];

function NavbarDemoPreview({ base, secondRow }: NavbarDemoPreviewProps) {
    const { Navbar, NavbarActions, NavbarBrand, NavbarItem, NavbarLink, NavbarNav, NavbarRow } =
        base === "base" ? BaseNavbar : UiSdkNavbar;
    const { Tooltip, TooltipContent, TooltipTrigger } =
        base === "base" ? BaseTooltip : UiSdkTooltip;
    const { Button } = base === "base" ? BaseButton : UiSdkButton;
    const [currentMainItem, setCurrentMainItem] = useState("Dashboard");
    const [currentSubItem, setCurrentSubItem] = useState("Overview");

    return (
        <Navbar className="w-full overflow-hidden rounded-lg shadow-xs ring-1 ring-border">
            <NavbarRow className={secondRow === "none" ? "border-b-0" : undefined}>
                <NavbarBrand href="#">Gneiss</NavbarBrand>
                <NavbarNav aria-label="Main">
                    {mainItems.map((item) => (
                        <NavbarItem key={item}>
                            <NavbarLink
                                href="#"
                                current={currentMainItem === item}
                                onClick={(event) => {
                                    event.preventDefault();
                                    setCurrentMainItem(item);
                                }}
                            >
                                {item}
                            </NavbarLink>
                        </NavbarItem>
                    ))}
                </NavbarNav>
                <NavbarActions>
                    {actions.map(({ label, Icon }) => (
                        <Tooltip key={label}>
                            <TooltipTrigger
                                render={
                                    <Button variant="ghost" size="icon-xs" aria-label={label} />
                                }
                            >
                                <Icon />
                            </TooltipTrigger>
                            <TooltipContent side="bottom">{label}</TooltipContent>
                        </Tooltip>
                    ))}
                </NavbarActions>
            </NavbarRow>
            {secondRow === "sub-navigation" && (
                <NavbarRow row="secondary" className="border-b-0">
                    <NavbarNav aria-label="Section">
                        {subItems.map((item) => (
                            <NavbarItem key={item}>
                                <NavbarLink
                                    href="#"
                                    current={currentSubItem === item}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        setCurrentSubItem(item);
                                    }}
                                >
                                    {item}
                                </NavbarLink>
                            </NavbarItem>
                        ))}
                    </NavbarNav>
                </NavbarRow>
            )}
        </Navbar>
    );
}

export default NavbarDemoPreview;
