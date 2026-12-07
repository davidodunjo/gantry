import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as BaseNavbar from "@registry/bases/base/ui/navbar";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkNavbar from "@registry/bases/ui-sdk/ui/navbar";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import { Bell01, SearchLg, Settings01 } from "@untitledui/icons";
import { useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const navbarDemoSecondaries = ["none", "sub-navigation"] as const;

type NavbarDemoPreviewProps = {
    base: ComponentBase;
    secondary: (typeof navbarDemoSecondaries)[number];
};

const items = ["Home", "Dashboard", "Projects", "Reports"];
const subItems = ["Overview", "Activity", "Members"];

function NavbarDemoPreview({ base, secondary }: NavbarDemoPreviewProps) {
    const isBase = base === "base";
    const { Navbar, NavbarActions, NavbarBrand, NavbarItem, NavbarLink, NavbarNav, NavbarRow } =
        isBase ? BaseNavbar : UiSdkNavbar;
    const { Tooltip, TooltipContent, TooltipTrigger } = isBase ? BaseTooltip : UiSdkTooltip;
    const Button = isBase ? BaseButton : UiSdkButton;
    const [current, setCurrent] = useState("Dashboard");
    const [sub, setSub] = useState("Overview");
    const actions = [
        { label: "Search", Icon: SearchLg },
        { label: "Settings", Icon: Settings01 },
        { label: "Notifications", Icon: Bell01 },
    ];

    return (
        <Navbar className="w-full overflow-hidden rounded-lg shadow-xs ring-1 ring-border">
            <NavbarRow className={secondary === "none" ? "border-b-0" : undefined}>
                <NavbarBrand href="#">Gantry</NavbarBrand>
                <NavbarNav aria-label="Main">
                    {items.map((item) => (
                        <NavbarItem key={item}>
                            <NavbarLink
                                href="#"
                                current={current === item}
                                onClick={(event) => {
                                    event.preventDefault();
                                    setCurrent(item);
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
            {secondary === "sub-navigation" && (
                <NavbarRow row="secondary" className="border-b-0">
                    <NavbarNav aria-label="Section">
                        {subItems.map((item) => (
                            <NavbarItem key={item}>
                                <NavbarLink
                                    href="#"
                                    current={sub === item}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        setSub(item);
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
