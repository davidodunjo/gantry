import { createFileRoute } from "@tanstack/react-router";
import { BarChartSquare02, BookOpen01, LifeBuoy01, Users01 } from "@untitledui/icons";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const alignOptions = ["start", "center", "end"] as const;
const iconOptions = ["hidden", "shown"] as const;
const linkListClassName = "grid gap-0.5 sm:grid-cols-2";

const menus = [
    {
        name: "Product",
        links: [
            { title: "Analytics", Icon: BarChartSquare02, iconName: "BarChartSquare02" },
            { title: "Teams", Icon: Users01, iconName: "Users01" },
        ],
    },
    {
        name: "Resources",
        links: [
            { title: "Guides", Icon: BookOpen01, iconName: "BookOpen01" },
            { title: "Support", Icon: LifeBuoy01, iconName: "LifeBuoy01" },
        ],
    },
];

export const Route = createFileRoute("/_docs/components/navigation-menu")({
    component: NavigationMenuPage,
});

function NavigationMenuPage() {
    const [align, setAlign] = useState<(typeof alignOptions)[number]>("start");
    const [icons, setIcons] = useState<(typeof iconOptions)[number]>("shown");
    const areIconsShown = icons === "shown";
    const alignProp = align === "start" ? "" : ` align="${align}"`;
    const menusCode = menus
        .map(
            (menu) =>
                `<NavigationMenuItem><NavigationMenuTrigger>${menu.name}</NavigationMenuTrigger><NavigationMenuContent><div className="${linkListClassName}">${menu.links
                    .map(
                        (link) =>
                            `<NavigationMenuLink href="#">${areIconsShown ? `<${link.iconName} />` : ""}${link.title}</NavigationMenuLink>`,
                    )
                    .join("")}</div></NavigationMenuContent></NavigationMenuItem>`,
        )
        .join("");

    return (
        <ComponentPage name="Navigation Menu" description="Links a site's sections from a bar.">
            <ComponentPlayground
                code={`<NavigationMenu${alignProp}><NavigationMenuList>${menusCode}<NavigationMenuItem><NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>Pricing</NavigationMenuLink></NavigationMenuItem></NavigationMenuList></NavigationMenu>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Align"
                            options={alignOptions}
                            value={align}
                            onChange={setAlign}
                        />
                        <PlaygroundControl
                            label="Icons"
                            options={iconOptions}
                            value={icons}
                            onChange={setIcons}
                        />
                    </>
                }
            >
                <NavigationMenu align={align}>
                    <NavigationMenuList>
                        {menus.map((menu) => (
                            <NavigationMenuItem key={menu.name}>
                                <NavigationMenuTrigger>{menu.name}</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <div className={linkListClassName}>
                                        {menu.links.map((link) => (
                                            <NavigationMenuLink key={link.title} href="#">
                                                {areIconsShown && <link.Icon />}
                                                {link.title}
                                            </NavigationMenuLink>
                                        ))}
                                    </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        ))}
                        <NavigationMenuItem>
                            <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
                                Pricing
                            </NavigationMenuLink>
                        </NavigationMenuItem>
                    </NavigationMenuList>
                </NavigationMenu>
            </ComponentPlayground>
        </ComponentPage>
    );
}
