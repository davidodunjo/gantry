// Table's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's Table
// (TableCard + Table): a bg-secondary header with a 12px/medium text-quaternary label, rows
// separated by 1px border-secondary lines drawn as ::after so they take no space, a bg-secondary
// hover and selected row, and 14px text-tertiary cells. The card surface is Card's.
// Sizes: `default` is Tight (header 36px, rows 48px, 16px side padding); `md` is Untitled's sm
// (header 36px, rows 56px, 20px side padding).
export const tableSizeNames = ["default", "md"] as const;

export type TableSize = (typeof tableSizeNames)[number];

export const tableCardClassName =
    "overflow-hidden rounded-xl bg-card text-card-foreground shadow-xs ring-1 ring-border";

export const tableContainerClassName = "relative w-full overflow-x-auto";

export const tableClassName = "group/table w-full caption-bottom text-sm";

export const tableHeaderClassName =
    "relative h-9 bg-secondary [&_tr]:h-9! [&_th]:after:pointer-events-none [&_th]:after:absolute [&_th]:after:inset-x-0 [&_th]:after:bottom-0 [&_th]:after:h-px [&_th]:after:bg-border";

export const tableBodyClassName = "";

export const tableFooterClassName = "border-t bg-secondary font-medium";

// Row dividers are an ::after on each cell, as Untitled draws them, so the last row has none.
export const tableRowClassName =
    "relative h-12 outline-ring transition-colors duration-100 ease-linear after:pointer-events-none hover:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-2 data-[state=selected]:bg-secondary aria-selected:bg-secondary group-data-[size=md]/table:h-14 [&>td]:after:absolute [&>td]:after:inset-x-0 [&>td]:after:bottom-0 [&>td]:after:h-px [&>td]:after:bg-border last:[&>td]:after:hidden";

export const tableHeadClassName =
    "relative px-4 text-left align-middle text-xs leading-4.5 font-medium whitespace-nowrap text-icon-hover group-data-[size=md]/table:px-5 has-[[role=checkbox]]:w-9 has-[[role=checkbox]]:pe-0";

export const tableCellClassName =
    "relative px-4 py-2 align-middle text-sm text-muted-foreground group-data-[size=md]/table:px-5 group-data-[size=md]/table:py-3 has-[[role=checkbox]]:pe-0";

export const tableCaptionClassName = "mt-3 mb-3 text-sm text-muted-foreground";

// Sortable heads are buttons: the label and a 12px chevron, quiet until hovered.
export const tableSortButtonClassName =
    "-mx-1 inline-flex cursor-pointer items-center gap-1 rounded px-1 text-xs leading-4.5 font-medium text-icon-hover outline-ring transition-colors duration-100 ease-linear hover:text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 [&_svg]:size-3 [&_svg]:shrink-0 [&_svg]:stroke-[3px] [&_svg]:text-icon";
