// Tabs' look, shared by the UI SDK and Base UI versions.
// Copied from Untitled UI's Tabs: `default` is its "button-border" (a 10px-radius well, filled bg-foreground/6 as Gantry's one look says,
// items that lift to a raised tab, bg-thumb with the skeuomorphic shadow) and `line` is its
// "underline" (a 1px baseline with a 2px bar under the selected tab; a left bar when vertical).
// Sizes are Untitled's 14px and 16px type. Weight is medium, not semibold. Spacing is Tight:
// 32px tabs in a 4px well.
export const tabsVariantNames = ["default", "line"] as const;

export const tabsSizeNames = ["default", "md"] as const;

export type TabsVariant = (typeof tabsVariantNames)[number];
export type TabsSize = (typeof tabsSizeNames)[number];

export const tabsClassName = "group/tabs flex gap-2 data-[orientation=horizontal]:flex-col";

const listVariantClassNames: Record<TabsVariant, string> = {
    default:
        "gap-1 rounded-[10px] bg-foreground/6 p-1 group-data-[orientation=vertical]/tabs:flex-col",
    line: "gap-3 group-data-[orientation=horizontal]/tabs:before:absolute group-data-[orientation=horizontal]/tabs:before:inset-x-0 group-data-[orientation=horizontal]/tabs:before:bottom-0 group-data-[orientation=horizontal]/tabs:before:h-px group-data-[orientation=horizontal]/tabs:before:bg-border group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:gap-1",
};

export function tabsListClassName(variant: TabsVariant) {
    return `group/tabs-list relative inline-flex w-fit items-center ${listVariantClassNames[variant]}`;
}

const tabVariantClassNames: Record<TabsVariant, string> = {
    default:
        "rounded-md not-aria-selected:hover:bg-background not-aria-selected:hover:text-secondary-foreground aria-selected:bg-thumb aria-selected:text-secondary-foreground aria-selected:shadow-xs-skeuomorphic group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start",
    line: "rounded-none border-transparent group-data-[orientation=horizontal]/tabs:border-b-2 group-data-[orientation=horizontal]/tabs:px-0.5 group-data-[orientation=horizontal]/tabs:pb-2.5 group-data-[orientation=vertical]/tabs:justify-start group-data-[orientation=vertical]/tabs:border-l-2 group-data-[orientation=vertical]/tabs:pr-3 group-data-[orientation=vertical]/tabs:pl-2.5 not-aria-selected:hover:border-input not-aria-selected:hover:text-secondary-foreground aria-selected:border-foreground aria-selected:text-foreground",
};

const tabSizeClassNames: Record<TabsVariant, Record<TabsSize, string>> = {
    default: { default: "h-8 px-3 text-sm", md: "h-9 px-3.5 text-base" },
    line: { default: "text-sm", md: "text-base" },
};

export function tabClassName(variant: TabsVariant, size: TabsSize) {
    return `z-10 inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 font-medium whitespace-nowrap text-muted-foreground outline-ring transition-[color,background-color,box-shadow,border-color] duration-100 ease-linear select-none focus-visible:outline-2 focus-visible:-outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-icon [&_svg:not([class*='size-'])]:size-4 aria-selected:[&_svg]:text-icon-hover ${tabVariantClassNames[variant]} ${tabSizeClassNames[variant][size]}`;
}

export const tabsPanelClassName =
    "flex-1 rounded-md text-sm outline-ring focus-visible:outline-2 focus-visible:outline-offset-2";
