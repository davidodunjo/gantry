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
    state: (typeof sidebarDemoStates)[number];
};

const mainRows: { label: string; Icon: ElementType; badge?: string }[] = [
    { label: "Home", Icon: Home01 },
    { label: "Dashboard", Icon: BarChart01 },
    { label: "Projects", Icon: Grid01 },
    { label: "Inbox", Icon: Inbox01, badge: "10" },
    { label: "Team", Icon: Users01 },
];

const reportLinks = ["Overview", "Files", "Activity"];

function SidebarDemoPreview({ base, state }: SidebarDemoPreviewProps) {
    const collapsed = state === "collapsed";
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
    } = base === "base" ? BaseSidebar : UiSdkSidebar;
    const { Tooltip, TooltipContent, TooltipTrigger } =
        base === "base" ? BaseTooltip : UiSdkTooltip;
    const [current, setCurrent] = useState("Dashboard");
    const [reportsOpen, setReportsOpen] = useState(true);

    function renderRow({ label, Icon, badge }: (typeof mainRows)[number]) {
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
                        <span className="px-1 text-base font-medium text-foreground">Gneiss</span>
                    </SidebarHeader>
                    <SidebarContent>
                        <SidebarGroup>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {mainRows.map(renderRow)}
                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            hasSubmenu
                                            aria-expanded={reportsOpen}
                                            onClick={() => setReportsOpen((value) => !value)}
                                            aria-label={collapsed ? "Reports" : undefined}
                                        >
                                            <File05 />
                                            <span>Reports</span>
                                        </SidebarMenuButton>
                                        {reportsOpen && (
                                            <SidebarMenuSub>
                                                {reportLinks.map((link) => (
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
