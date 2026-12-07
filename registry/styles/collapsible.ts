// Collapsible has no look of its own: shadcn's is unstyled and Untitled has none. The panel only
// eases its height open and shut, from the measured height each base exposes.
export const collapsiblePanelClassName =
    "h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-150 ease-out data-ending-style:h-0 data-starting-style:h-0";
