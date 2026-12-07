// Command's look, shared by the UI SDK and Base UI versions: the search palette David picked
// (/samples/duet-ideas, section 4). Untitled UI has no free command menu, so it takes Untitled's
// colours, ring and shadow with Gantry's Tight spacing: a 12px-radius surface with shadow-xl, a
// borderless 44px search row (16px quiet icon, 14px text in Untitled's placeholder colour, a clear
// button) over a border-secondary line, optional 12px tabs with the active one on bg-primary_hover,
// groups 8px apart with 12px muted labels, 32px rows (16px muted icon, name in the foreground, an
// optional muted hint after it), and an optional footer of key hints. In a dialog the dialog is the
// surface.
import { menuItemClassName } from "@registry/styles/menu";

export {
    menuLabelClassName as commandGroupLabelClassName,
    menuSeparatorClassName as commandSeparatorClassName,
    menuShortcutClassName as commandShortcutClassName,
} from "@registry/styles/menu";

export const commandClassName =
    "flex size-full flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-xl ring-1 ring-border outline-hidden";

export const commandInputWrapperClassName =
    "flex h-11 shrink-0 items-center gap-2 border-b px-3 [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-icon";

export const commandInputClassName =
    "h-full w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-icon-hover disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-search-cancel-button]:hidden";

export const commandClearClassName =
    "-me-1 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-icon outline-ring transition-colors duration-100 ease-linear hover:bg-accent hover:text-icon-hover focus-visible:outline-2 [&_svg]:size-4";

export const commandTabsClassName = "flex shrink-0 gap-1 px-2 pt-2";

export const commandTabClassName =
    "cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-muted-foreground outline-ring transition-colors duration-100 ease-linear hover:text-foreground focus-visible:outline-2 aria-selected:bg-thumb aria-selected:text-foreground aria-selected:shadow-xs-skeuomorphic";

export const commandListClassName =
    "flex max-h-75 scroll-py-1 flex-col gap-2 overflow-x-hidden overflow-y-auto p-1 pt-2 outline-none";

export const commandEmptyClassName = "py-6 text-center text-sm text-muted-foreground";

export const commandGroupClassName = "flex flex-col gap-px";

export const commandItemClassName = `${menuItemClassName} text-foreground [&_svg:not([class*='text-'])]:text-icon`;

export const commandHintClassName = "min-w-0 truncate font-normal text-muted-foreground";

export const commandFooterClassName =
    "flex shrink-0 items-center gap-3 border-t px-3 py-2 text-xs text-muted-foreground";

export const commandKeyHintClassName = "flex items-center gap-1";

export const commandKeyClassName =
    "grid h-4.5 min-w-4.5 place-items-center rounded-sm bg-background px-1 font-sans text-[11px] font-medium text-muted-foreground ring-1 ring-border ring-inset";

// Inside CommandDialog: the dialog draws the surface, so the command drops its own.
export const commandDialogContentClassName =
    "gap-0 overflow-hidden p-0 sm:p-0 [&_[data-slot=command]]:rounded-none [&_[data-slot=command]]:shadow-none [&_[data-slot=command]]:ring-0";
