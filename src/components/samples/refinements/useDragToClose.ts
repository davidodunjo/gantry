import { type PointerEvent, useRef } from "react";

type DragToCloseOptions = {
    // The way the surface leaves: down for a bottom sheet, right for a right-hand sheet.
    direction: "down" | "right";
    onClose: () => void;
    // Off, only distance counts: the surface must be dragged past half its size.
    usesVelocity?: boolean;
    // Off, dragging past the open edge moves the surface 1:1 instead of resisting.
    resists?: boolean;
    isEnabled?: () => boolean;
};

// Faster than this (px/ms) toward the closed edge counts as a fling, however short the drag.
const flingVelocity = 0.45;
// Velocity is read over the last few moves only, so a drag that stops before release is not a fling.
const velocityWindowMilliseconds = 80;
const settleTransition = "transform 320ms cubic-bezier(0.32, 0.72, 0, 1)";

// Rubber band past the open edge: the further you pull, the less it moves, never more than `size`.
function resist(distance: number, size: number) {
    return (1 - 1 / ((Math.abs(distance) * 0.55) / size + 1)) * size * Math.sign(distance);
}

function isInteractive(target: EventTarget) {
    return (
        target instanceof Element &&
        target.closest("button, a, input, textarea, select, [role=button], [data-no-drag]") !== null
    );
}

// Pointer handlers that let a surface be dragged toward its closed edge and flung shut. The
// transform is written straight to the element, so dragging never re-renders React.
function useDragToClose({
    direction,
    onClose,
    usesVelocity = true,
    resists = true,
    isEnabled = () => true,
}: DragToCloseOptions) {
    const dragRef = useRef<{
        start: number;
        offset: number;
        samples: { time: number; position: number }[];
        element: HTMLElement;
    } | null>(null);

    function position(event: PointerEvent) {
        return direction === "down" ? event.clientY : event.clientX;
    }

    function setTransform(element: HTMLElement, offset: number, transition = "none") {
        element.style.transition = transition;
        element.style.transform =
            direction === "down"
                ? `translate3d(0, ${offset}px, 0)`
                : `translate3d(${offset}px, 0, 0)`;
    }

    function onPointerDown(event: PointerEvent<HTMLElement>) {
        if (event.button !== 0 || !isEnabled() || isInteractive(event.target)) return;

        const element = event.currentTarget;
        // Synthetic or already-released pointers cannot be captured; the drag still works.
        try {
            element.setPointerCapture(event.pointerId);
        } catch {}
        dragRef.current = {
            start: position(event),
            offset: 0,
            samples: [{ time: event.timeStamp, position: position(event) }],
            element,
        };
    }

    function onPointerMove(event: PointerEvent<HTMLElement>) {
        const drag = dragRef.current;
        if (!drag) return;

        const distance = position(event) - drag.start;
        const size = direction === "down" ? drag.element.offsetHeight : drag.element.offsetWidth;
        drag.offset = distance >= 0 || !resists ? distance : resist(distance, size * 0.15);
        drag.samples = [
            ...drag.samples.filter(
                (sample) => event.timeStamp - sample.time < velocityWindowMilliseconds,
            ),
            { time: event.timeStamp, position: position(event) },
        ];
        setTransform(drag.element, drag.offset);
    }

    function onPointerUp(event: PointerEvent<HTMLElement>) {
        const drag = dragRef.current;
        if (!drag) return;
        dragRef.current = null;

        const size = direction === "down" ? drag.element.offsetHeight : drag.element.offsetWidth;
        const first = drag.samples[0];
        const elapsed = Math.max(1, event.timeStamp - first.time);
        const velocity =
            event.timeStamp - first.time < velocityWindowMilliseconds * 2
                ? (position(event) - first.position) / elapsed
                : 0;
        const isFling = usesVelocity && velocity > flingVelocity && drag.offset > 8;
        const isFar = drag.offset > size / 2;

        if (!isFling && !isFar) return settle(drag.element);

        // Finish at the fling's own speed, so a quick flick leaves quickly and a slow drag eases out.
        const remaining = size - drag.offset;
        const duration = Math.min(320, Math.max(120, remaining / Math.max(velocity, 1.2)));
        setTransform(
            drag.element,
            size + 24,
            `transform ${duration}ms cubic-bezier(0.2, 0.8, 0.2, 1)`,
        );
        window.setTimeout(onClose, duration);
    }

    function onPointerCancel() {
        const drag = dragRef.current;
        if (!drag) return;
        dragRef.current = null;
        settle(drag.element);
    }

    // Spring back, then hand transform and transition back to the component's own classes, so
    // its close button still plays the normal exit.
    function settle(element: HTMLElement) {
        setTransform(element, 0, settleTransition);
        window.setTimeout(() => {
            if (dragRef.current) return;
            element.style.transition = "";
            element.style.transform = "";
        }, 340);
    }

    return { onPointerDown, onPointerMove, onPointerUp, onPointerCancel };
}

export default useDragToClose;
