import { createFileRoute } from "@tanstack/react-router";
import { BarChartSquare02, Folder, HomeLine, Inbox01, Settings01 } from "@untitledui/icons";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarInset,
    SidebarMenu,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";

const variantOptions = ["sidebar", "floating", "inset"] as const;
const collapsibleOptions = ["icon", "offcanvas"] as const;

const menuItems = [
    { title: "Home", icon: HomeLine, iconName: "HomeLine", isActive: true },
    { title: "Inbox", icon: Inbox01, iconName: "Inbox01", badge: "4" },
    { title: "Projects", icon: Folder, iconName: "Folder" },
    { title: "Reports", icon: BarChartSquare02, iconName: "BarChartSquare02" },
    { title: "Settings", icon: Settings01, iconName: "Settings01" },
] as const;

export const Route = createFileRoute("/_docs/components/sidebar")({ component: SidebarPage });

function SidebarPage() {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("sidebar");
    const [collapsible, setCollapsible] = useState<(typeof collapsibleOptions)[number]>("icon");
    const sidebarProps = `${variant === "sidebar" ? "" : ` variant="${variant}"`}${collapsible === "offcanvas" ? "" : ` collapsible="${collapsible}"`}`;
    const itemsCode = menuItems
        .map(
            (menuItem) =>
                `<SidebarMenuItem><SidebarMenuButton${"isActive" in menuItem ? " isActive" : ""} tooltip="${menuItem.title}"><${menuItem.iconName} /><span>${menuItem.title}</span></SidebarMenuButton>${"badge" in menuItem ? `<SidebarMenuBadge>${menuItem.badge}</SidebarMenuBadge>` : ""}</SidebarMenuItem>`,
        )
        .join("");

    return (
        <ComponentPage name="Sidebar" description="Holds an app's navigation down one side.">
            <ComponentPlayground
                tall
                code={`<SidebarProvider className="relative h-80 min-h-0 w-lg max-w-full overflow-hidden rounded-xl ring-1 ring-border"><Sidebar${sidebarProps} className="absolute h-full"><SidebarContent><SidebarGroup><SidebarGroupLabel>Workspace</SidebarGroupLabel><SidebarGroupContent><SidebarMenu>${itemsCode}</SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent></Sidebar><SidebarInset><header className="flex h-12 items-center gap-2 px-3"><SidebarTrigger /><span className="text-sm font-medium text-foreground">Home</span></header></SidebarInset></SidebarProvider>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Variant"
                            options={variantOptions}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Collapsible"
                            options={collapsibleOptions}
                            value={collapsible}
                            onChange={setCollapsible}
                        />
                    </>
                }
            >
                <SidebarProvider className="relative h-80 min-h-0 w-lg max-w-full overflow-hidden rounded-xl ring-1 ring-border">
                    <Sidebar
                        variant={variant}
                        collapsible={collapsible}
                        className="absolute h-full"
                    >
                        <SidebarContent>
                            <SidebarGroup>
                                <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                                <SidebarGroupContent>
                                    <SidebarMenu>
                                        {menuItems.map((menuItem) => (
                                            <SidebarMenuItem key={menuItem.title}>
                                                <SidebarMenuButton
                                                    isActive={"isActive" in menuItem}
                                                    tooltip={menuItem.title}
                                                >
                                                    <menuItem.icon />
                                                    <span>{menuItem.title}</span>
                                                </SidebarMenuButton>
                                                {"badge" in menuItem && (
                                                    <SidebarMenuBadge>
                                                        {menuItem.badge}
                                                    </SidebarMenuBadge>
                                                )}
                                            </SidebarMenuItem>
                                        ))}
                                    </SidebarMenu>
                                </SidebarGroupContent>
                            </SidebarGroup>
                        </SidebarContent>
                    </Sidebar>
                    <SidebarInset>
                        <header className="flex h-12 items-center gap-2 px-3">
                            <SidebarTrigger />
                            <span className="text-sm font-medium text-foreground">Home</span>
                        </header>
                    </SidebarInset>
                </SidebarProvider>
            </ComponentPlayground>
        </ComponentPage>
    );
}
