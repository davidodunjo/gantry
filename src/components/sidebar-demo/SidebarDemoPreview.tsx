import * as BaseSidebar from "@registry/bases/base/ui/sidebar";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import * as UiSdkSidebar from "@registry/bases/ui-sdk/ui/sidebar";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import {
    BarChart01,
    File05,
    Grid01,
    Home01,
    Inbox01,
    LifeBuoy01,
    Settings01,
    Users01,
} from "@untitledui/icons";
import { type ElementType, useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const sidebarDemoStates = ["expanded", "collapsed"] as const;

type SidebarDemoPreviewProps = {
    base: ComponentBase;
    collapsed: boolean;
};

const main: { label: string; Icon: ElementType; badge?: string }[] = [
    { label: "Home", Icon: Home01 },
    { label: "Dashboard", Icon: BarChart01 },
    { label: "Projects", Icon: Grid01 },
    { label: "Inbox", Icon: Inbox01, badge: "10" },
    { label: "Team", Icon: Users01 },
];

const projectLinks = ["Overview", "Files", "Activity"];

function SidebarDemoPreview({ base, collapsed }: SidebarDemoPreviewProps) {
    const isBase = base === "base";
    const {
        Sidebar,
        SidebarContent,
        SidebarFooter,
        SidebarGroup,
        SidebarGroupContent,
        SidebarGroupLabel,
        SidebarHeader,
        SidebarInset,
        SidebarMenu,
        SidebarMenuBadge,
        SidebarMenuButton,
        SidebarMenuItem,
        SidebarMenuSub,
        SidebarMenuSubButton,
        SidebarMenuSubItem,
        SidebarProvider,
    } = isBase ? BaseSidebar : UiSdkSidebar;
    const { Tooltip, TooltipContent, TooltipTrigger } = isBase ? BaseTooltip : UiSdkTooltip;
    const [current, setCurrent] = useState("Dashboard");
    const [open, setOpen] = useState(true);

    // Collapsed rows are icon-only, so each gets a Tooltip with its name.
    function renderRow({ label, Icon, badge }: (typeof main)[number]) {
        const button = (
            <SidebarMenuButton
                isActive={current === label}
                aria-label={collapsed ? label : undefined}
                onClick={() => setCurrent(label)}
            >
                <Icon />
                <span>{label}</span>
                {badge && <SidebarMenuBadge>{badge}</SidebarMenuBadge>}
            </SidebarMenuButton>
        );

        return (
            <SidebarMenuItem key={label}>
                {collapsed ? (
                    <Tooltip>
                        <TooltipTrigger render={button} />
                        <TooltipContent side="right">{label}</TooltipContent>
                    </Tooltip>
                ) : (
                    button
                )}
            </SidebarMenuItem>
        );
    }

    return (
        <div className="h-[28rem] w-full max-w-3xl overflow-hidden rounded-lg bg-card shadow-xs ring-1 ring-border">
            <SidebarProvider open={!collapsed} className="h-full">
                <Sidebar>
                    <SidebarHeader>
                        <span className="px-1 text-base font-medium text-foreground">Gantry</span>
                    </SidebarHeader>
                    <SidebarContent>
                        <SidebarGroup>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {main.map((item) => renderRow(item))}
                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            hasSubmenu
                                            aria-expanded={open}
                                            onClick={() => setOpen((value) => !value)}
                                            aria-label={collapsed ? "Reports" : undefined}
                                        >
                                            <File05 />
                                            <span>Reports</span>
                                        </SidebarMenuButton>
                                        {open && (
                                            <SidebarMenuSub>
                                                {projectLinks.map((link) => (
                                                    <SidebarMenuSubItem key={link}>
                                                        <SidebarMenuSubButton
                                                            href="#"
                                                            isActive={current === link}
                                                            onClick={(event) => {
                                                                event.preventDefault();
                                                                setCurrent(link);
                                                            }}
                                                        >
                                                            <span>{link}</span>
                                                        </SidebarMenuSubButton>
                                                    </SidebarMenuSubItem>
                                                ))}
                                            </SidebarMenuSub>
                                        )}
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>
                    <SidebarFooter>
                        <SidebarGroupLabel>Account</SidebarGroupLabel>
                        <SidebarMenu>
                            {renderRow({ label: "Support", Icon: LifeBuoy01 })}
                            {renderRow({ label: "Settings", Icon: Settings01 })}
                        </SidebarMenu>
                    </SidebarFooter>
                </Sidebar>
                <SidebarInset className="p-3">
                    <p className="text-sm text-muted-foreground">
                        {collapsed ? "The sidebar is collapsed to icons." : "Page content."}
                    </p>
                </SidebarInset>
            </SidebarProvider>
        </div>
    );
}

export default SidebarDemoPreview;
