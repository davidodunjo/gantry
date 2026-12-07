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

function isPanel(element: Element | null): element is HTMLElement {
    return element instanceof HTMLElement && element.dataset.slot === "resizable-panel";
}

function panelsAround(handle: HTMLElement): [HTMLElement, HTMLElement] | null {
    const before = handle.previousElementSibling;
    const after = handle.nextElementSibling;
    return isPanel(before) && isPanel(after) ? [before, after] : null;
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

    function lengthOf(element: HTMLElement | null) {
        if (!element) return 0;
        return horizontal ? element.clientWidth : element.clientHeight;
    }

    function forwardOf(handle: HTMLElement) {
        return horizontal && getComputedStyle(handle).direction === "rtl" ? -1 : 1;
    }

    function move(handle: HTMLElement, start: [number, number], delta: number) {
        const panels = panelsAround(handle);
        if (!panels) return;
        const groupSize = lengthOf(handle.parentElement);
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
        if (!panels) return null;
        const all = [...(handle.parentElement?.children ?? [])].filter(isPanel);
        const measured = all.map((panel) => {
            const rect = panel.getBoundingClientRect();
            return horizontal ? rect.width : rect.height;
        });
        all.forEach((panel, index) => {
            panel.style.flexGrow = String(measured[index]);
        });
        return [measured[all.indexOf(panels[0])], measured[all.indexOf(panels[1])]];
    }

    function onPointerDown(event: PointerEvent<HTMLDivElement>) {
        const handle = event.currentTarget;
        const start = sizes(handle);
        if (!start) return;
        const origin = horizontal ? event.clientX : event.clientY;
        const forward = forwardOf(handle);

        handle.setPointerCapture(event.pointerId);
        setDragging(true);

        const onMove = (next: globalThis.PointerEvent) => {
            const position = horizontal ? next.clientX : next.clientY;
            move(handle, start, (position - origin) * forward);
        };

        const onUp = () => {
            setDragging(false);
            handle.removeEventListener("pointermove", onMove);
            handle.removeEventListener("pointerup", onUp);
            handle.removeEventListener("pointercancel", onUp);
        };

        handle.addEventListener("pointermove", onMove);
        handle.addEventListener("pointerup", onUp);
        handle.addEventListener("pointercancel", onUp);
    }

    function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        const handle = event.currentTarget;
        const groupSize = lengthOf(handle.parentElement);
        const step = (event.shiftKey ? 0.1 : 0.05) * groupSize * forwardOf(handle);
        const deltas: Record<string, number> = horizontal
            ? { ArrowLeft: -step, ArrowRight: step, Home: -groupSize, End: groupSize }
            : { ArrowUp: -step, ArrowDown: step, Home: -groupSize, End: groupSize };
        if (!Object.hasOwn(deltas, event.key)) return;
        event.preventDefault();
        const start = sizes(handle);
        if (start) move(handle, start, deltas[event.key]);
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
