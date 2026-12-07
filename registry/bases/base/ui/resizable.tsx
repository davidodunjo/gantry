import {
    type ResizableDirection,
    resizableGripClassName,
    resizableGroupClassName,
    resizableHandleClassName,
    resizablePanelClassName,
} from "@registry/styles/resizable";
import { DotsGrid } from "@untitledui/icons";
import {
    type ComponentProps,
    type CSSProperties,
    type KeyboardEvent,
    type PointerEvent,
    createContext,
    useContext,
    useState,
} from "react";
import { cn } from "@/lib/utils";

// Base UI has no resizable panels, so this is a small hand-built one with the same props as the
// UI SDK version: sizes are percentages, a handle sits between two panels, and the drag or the
// arrow keys move the line between them (Shift moves 10%, Home and End go to the limits).
const DirectionContext = createContext<ResizableDirection>("horizontal");

function ResizablePanelGroup({
    className,
    direction = "horizontal",
    ...props
}: ComponentProps<"div"> & { direction?: ResizableDirection }) {
    return (
        <DirectionContext.Provider value={direction}>
            <div
                data-slot="resizable-panel-group"
                data-orientation={direction}
                className={cn(resizableGroupClassName(direction), className)}
                {...props}
            />
        </DirectionContext.Provider>
    );
}

type ResizablePanelProps = ComponentProps<"div"> & {
    defaultSize?: number;
    minSize?: number;
    maxSize?: number;
};

// Sizes grow as flex weights; a panel with no defaultSize takes an equal share of what is left.
function ResizablePanel({
    className,
    defaultSize,
    minSize = 0,
    maxSize = 100,
    style,
    ...props
}: ResizablePanelProps) {
    return (
        <div
            data-slot="resizable-panel"
            data-min-size={minSize}
            data-max-size={maxSize}
            style={{ "--panel-grow": defaultSize ?? 1, ...style } as CSSProperties}
            className={cn(resizablePanelClassName, className)}
            {...props}
        />
    );
}

function panelsAround(handle: HTMLElement) {
    const before = handle.previousElementSibling;
    const after = handle.nextElementSibling;

    return before instanceof HTMLElement && after instanceof HTMLElement ? [before, after] : null;
}

function ResizableHandle({
    className,
    withHandle,
    children,
    ...props
}: ComponentProps<"div"> & { withHandle?: boolean }) {
    const direction = useContext(DirectionContext);
    const [dragging, setDragging] = useState(false);
    const horizontal = direction === "horizontal";

    // Gives every panel its measured pixel size as its weight, then moves `delta` px between the
    // two beside the handle, inside their min and max sizes.
    function move(handle: HTMLElement, start: [number, number], delta: number) {
        const panels = panelsAround(handle);
        const group = handle.parentElement;

        if (!panels || !group) {
            return;
        }

        const groupSize = horizontal ? group.clientWidth : group.clientHeight;
        const total = start[0] + start[1];
        const bounds = panels.map((panel) => ({
            min: (Number(panel.dataset.minSize) / 100) * groupSize,
            max: (Number(panel.dataset.maxSize) / 100) * groupSize,
        }));
        const lower = Math.max(bounds[0].min, total - bounds[1].max);
        const upper = Math.min(bounds[0].max, total - bounds[1].min);
        const first = Math.min(Math.max(start[0] + delta, lower), Math.max(lower, upper));

        panels[0].style.flexGrow = String(first);
        panels[1].style.flexGrow = String(total - first);
    }

    function sizes(handle: HTMLElement): [number, number] | null {
        const panels = panelsAround(handle);

        if (!panels) {
            return null;
        }

        // Measure every panel first, then write the sizes, so one write cannot move another's reading.
        const all = [...(handle.parentElement?.children ?? [])].filter(
            (panel): panel is HTMLElement =>
                panel instanceof HTMLElement && panel.dataset.slot === "resizable-panel",
        );
        const measured = all.map((panel) => {
            const rect = panel.getBoundingClientRect();

            return horizontal ? rect.width : rect.height;
        });

        all.forEach((panel, index) => {
            panel.style.flexGrow = String(measured[index]);
        });

        const before = measured[all.indexOf(panels[0])];
        const after = measured[all.indexOf(panels[1])];

        return [before, after];
    }

    function onPointerDown(event: PointerEvent<HTMLDivElement>) {
        const handle = event.currentTarget;
        const start = sizes(handle);

        if (!start) {
            return;
        }

        const origin = horizontal ? event.clientX : event.clientY;

        handle.setPointerCapture(event.pointerId);
        setDragging(true);

        function onMove(next: globalThis.PointerEvent) {
            move(
                handle,
                start as [number, number],
                (horizontal ? next.clientX : next.clientY) - origin,
            );
        }

        function onUp() {
            setDragging(false);
            handle.removeEventListener("pointermove", onMove);
            handle.removeEventListener("pointerup", onUp);
            handle.removeEventListener("pointercancel", onUp);
        }

        handle.addEventListener("pointermove", onMove);
        handle.addEventListener("pointerup", onUp);
        handle.addEventListener("pointercancel", onUp);
    }

    function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        const handle = event.currentTarget;
        const group = handle.parentElement;
        const step =
            (event.shiftKey ? 0.1 : 0.05) *
            (horizontal ? (group?.clientWidth ?? 0) : (group?.clientHeight ?? 0));
        const keys = horizontal
            ? { ArrowLeft: -step, ArrowRight: step }
            : { ArrowUp: -step, ArrowDown: step };
        const limit = horizontal ? group?.clientWidth : group?.clientHeight;
        const delta =
            event.key === "Home"
                ? -(limit ?? 0)
                : event.key === "End"
                  ? (limit ?? 0)
                  : keys[event.key as keyof typeof keys];

        if (delta === undefined) {
            return;
        }

        event.preventDefault();

        const start = sizes(handle);

        if (start) {
            move(handle, start, delta);
        }
    }

    return (
        <div
            role="separator"
            tabIndex={0}
            aria-orientation={horizontal ? "vertical" : "horizontal"}
            data-slot="resizable-handle"
            data-dragging={dragging ? "" : undefined}
            className={cn(resizableHandleClassName, className)}
            onPointerDown={onPointerDown}
            onKeyDown={onKeyDown}
            {...props}
        >
            {withHandle && (
                <div className={resizableGripClassName}>
                    <DotsGrid />
                </div>
            )}
            {children}
        </div>
    );
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup };
