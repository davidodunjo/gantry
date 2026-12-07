import { type PointerEvent, useRef } from "react";

type DragToCloseOptions = {
    direction: "down" | "right";
    onClose: () => void;
    usesVelocity?: boolean;
    resists?: boolean;
    isEnabled?: () => boolean;
};

const flingVelocity = 0.45;
const velocityWindowMilliseconds = 80;
const settleTransition = "transform 320ms cubic-bezier(0.32, 0.72, 0, 1)";

function resist(distance: number, size: number) {
    return (1 - 1 / ((Math.abs(distance) * 0.55) / size + 1)) * size * Math.sign(distance);
}

function isInteractive(target: EventTarget) {
    return (
        target instanceof Element &&
        target.closest("button, a, input, textarea, select, [role=button], [data-no-drag]") !== null
    );
}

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
