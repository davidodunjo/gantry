import type { DensityStyles } from "@/components/samples/density/DensityColumn";

const surface = "bg-popover text-popover-foreground shadow-lg ring-1 ring-border";

// A: batch 1 as built, measured from Untitled. 36px rows, 24px dialog padding.
export const currentDensity: DensityStyles = {
    surface: `${surface} rounded-lg`,
    menu: "flex w-62 flex-col py-1",
    menuItem:
        "mx-1.5 my-px flex items-center gap-2 rounded-md px-2.5 py-2 text-sm font-medium text-secondary-foreground",
    menuSeparator: "my-1 h-px w-full bg-border",
    selectTrigger:
        "flex h-10 w-62 items-center rounded-lg bg-background px-3.5 text-base shadow-xs ring-1 ring-input ring-inset",
    selectList: "flex w-62 flex-col py-1",
    selectWell: "contents",
    selectItem:
        "mx-1.5 my-px flex items-center gap-2 rounded-md px-2.5 py-2.5 text-base font-medium text-secondary-foreground",
    selectSelectedItem: "bg-accent",
    isCheckAtEnd: false,
    popover: "flex w-62 flex-col gap-4 rounded-lg p-4",
    dialog: "relative flex w-full max-w-100 flex-col gap-5 rounded-2xl bg-background p-6 shadow-xl ring-1 ring-border",
    dialogFooter: "mt-3 grid auto-cols-fr grid-flow-col gap-3",
    dialogButtonSize: "default",
    tooltip: "max-w-60 rounded-lg bg-primary px-3 py-2 text-xs font-medium text-primary-foreground",
};

// B: Tight. Every popup shares the menu's padding: p-1, 32px rows at px-1.5, inset separators,
// 16px dialogs with natural-width buttons on the right, a 12px tooltip with a small second line.
export const tightDensity: DensityStyles = {
    surface: `${surface} rounded-lg`,
    menu: "flex w-56 flex-col gap-px p-1",
    menuItem:
        "flex h-8 items-center gap-2 rounded-md px-1.5 text-sm font-medium text-secondary-foreground",
    menuSeparator: "mx-2 my-1 h-px bg-border",
    selectTrigger:
        "flex h-9 w-56 items-center rounded-lg bg-background px-3 text-sm shadow-xs ring-1 ring-input ring-inset",
    selectList: "flex w-56 flex-col gap-px p-1",
    selectWell: "contents",
    selectItem:
        "flex h-8 items-center gap-2 rounded-md px-1.5 text-sm font-medium text-secondary-foreground",
    selectSelectedItem: "text-foreground",
    isCheckAtEnd: true,
    popover: "flex w-56 flex-col gap-2 rounded-lg p-3",
    dialog: "relative flex w-full max-w-100 flex-col gap-3 rounded-xl bg-background p-4 shadow-xl ring-1 ring-border",
    dialogFooter: "flex justify-end gap-2",
    dialogButtonSize: "xs",
    tooltip: "max-w-44 rounded-md bg-primary px-2 py-1 text-xs font-medium text-primary-foreground",
};

// C: Soft. The same tight spacing on rounder, softer surfaces: 19px menus with a 6px inset,
// 11px rows, choices in a muted inset well with the selected one raised, as in duet's Pillow look.
export const softDensity: DensityStyles = {
    surface: `${surface} rounded-[19px]`,
    menu: "flex w-56 flex-col gap-px p-1.5",
    menuItem:
        "flex h-8 items-center gap-2 rounded-[11px] ps-[9px] pe-1.5 text-sm font-medium text-secondary-foreground",
    menuSeparator: "mx-2 my-1 h-px bg-border",
    selectTrigger: "flex h-9 w-56 items-center rounded-[11px] bg-muted px-3 text-sm",
    selectList: "flex w-56 flex-col p-1.5",
    selectWell: "flex flex-col gap-px rounded-[13px] bg-muted p-[3px]",
    selectItem:
        "flex h-8 items-center gap-2 rounded-[11px] ps-[9px] pe-1.5 text-sm font-medium text-secondary-foreground",
    selectSelectedItem: "bg-card text-foreground shadow-xs-skeuomorphic",
    isCheckAtEnd: true,
    popover: "flex w-56 flex-col gap-2 rounded-[19px] p-3",
    dialog: "relative flex w-full max-w-100 flex-col gap-3 rounded-[19px] bg-background p-4 shadow-xl ring-1 ring-border",
    dialogFooter: "flex justify-end gap-2",
    dialogButtonSize: "xs",
    tooltip:
        "max-w-44 rounded-[11px] bg-primary px-2.5 py-1.5 text-xs font-medium text-primary-foreground",
};
