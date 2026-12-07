// Tooltip's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's Tooltip:
// bg-primary-solid, 12px medium white text, 8px/12px padding, an 8px radius, shadow-lg, at most
// 320px wide, 6px from the trigger after a 300ms rest, fading and zooming in from 95% while
// sliding 2px away from the trigger. Untitled's text-xs is 12/18px, hence leading-4.5. It shows no arrow by default, so neither does Gantry.

export const tooltipDelay = 300;

export const tooltipSideOffset = 6;

export const tooltipContentClassName =
    "z-50 flex w-fit max-w-44 origin-(--transform-origin) flex-col gap-0.5 rounded-md bg-tooltip px-2 py-1 text-xs leading-4.5 font-medium text-tooltip-foreground shadow-lg transition-[opacity,scale,translate] duration-150 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:ease-in data-starting-style:scale-95 data-starting-style:opacity-0 data-[side=bottom]:data-starting-style:-translate-y-0.5 data-[side=left]:data-starting-style:translate-x-0.5 data-[side=right]:data-starting-style:-translate-x-0.5 data-[side=top]:data-starting-style:translate-y-0.5";
