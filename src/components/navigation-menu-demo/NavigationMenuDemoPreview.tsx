import * as BaseNavigationMenu from "@registry/bases/base/ui/navigation-menu";
import * as UiSdkNavigationMenu from "@registry/bases/ui-sdk/ui/navigation-menu";
import type { ComponentBase } from "@/configs/componentBases";

export const navigationMenuDemoPanelRows = ["hints", "plain"] as const;

type NavigationMenuDemoPreviewProps = {
    base: ComponentBase;
    panelRows: (typeof navigationMenuDemoPanelRows)[number];
};

const sections = [
    {
        value: "product",
        label: "Product",
        links: [
            { title: "Overview", hint: "See everything in one place." },
            { title: "Analytics", hint: "Track how people use it." },
            { title: "Integrations", hint: "Connect the tools you use." },
        ],
    },
    {
        value: "resources",
        label: "Resources",
        links: [
            { title: "Docs", hint: "Guides and API reference." },
            { title: "Changelog", hint: "What shipped this week." },
        ],
    },
];

function NavigationMenuDemoPreview({ base, panelRows }: NavigationMenuDemoPreviewProps) {
    const {
        NavigationMenu,
        NavigationMenuContent,
        NavigationMenuItem,
        NavigationMenuLink,
        NavigationMenuLinkHint,
        NavigationMenuList,
        NavigationMenuTrigger,
    } = base === "base" ? BaseNavigationMenu : UiSdkNavigationMenu;

    return (
        <NavigationMenu aria-label="Main">
            <NavigationMenuList>
                {sections.map((section) => (
                    <NavigationMenuItem key={section.value} value={section.value}>
                        <NavigationMenuTrigger>{section.label}</NavigationMenuTrigger>
                        <NavigationMenuContent>
                            <ul>
                                {section.links.map((link) => (
                                    <li key={link.title}>
                                        <NavigationMenuLink href="#">
                                            {link.title}
                                            {panelRows === "hints" && (
                                                <NavigationMenuLinkHint>
                                                    {link.hint}
                                                </NavigationMenuLinkHint>
                                            )}
                                        </NavigationMenuLink>
                                    </li>
                                ))}
                            </ul>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                ))}
                <NavigationMenuItem>
                    <NavigationMenuLink bar href="#">
                        Pricing
                    </NavigationMenuLink>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    );
}

export default NavigationMenuDemoPreview;
