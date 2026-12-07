import {
    selectScrollDownButtonClassName,
    selectScrollUpButtonClassName,
} from "@registry/styles/select";
// Scroll arrows with shadcn's pacing, for the UI SDK Select. Base UI's arrows (which shadcn uses)
// move one row every 40ms once the pointer moves on them; UI SDK's glide at a constant 0.5px/ms,
// which reads slower and vaguer. These replace UI SDK's arrows so both bases scroll alike.
import { ChevronDown, ChevronUp } from "@untitledui/icons";
import {
    createContext,
    type ReactNode,
    type RefObject,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import { cn } from "@/lib/utils";

const stepMilliseconds = 40;

export const SelectScrollListContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

type Direction = "up" | "down";

// The scrollTop that brings the next row past the arrow fully into view, as Base UI computes it.
function getNextScrollTop(list: HTMLElement, direction: Direction, arrowHeight: number) {
    const items = [...list.querySelectorAll<HTMLElement>("[role=option]")];
    const maxScrollTop = list.scrollHeight - list.clientHeight;

    if (direction === "down") {
        const visibleBottom = list.scrollTop + list.clientHeight - arrowHeight + 1;
        const nextItem = items.find((item) => item.offsetTop + item.offsetHeight > visibleBottom);

        if (!nextItem) return maxScrollTop;

        return Math.min(
            maxScrollTop,
            nextItem.offsetTop + nextItem.offsetHeight - list.clientHeight + arrowHeight,
        );
    }

    const visibleTop = list.scrollTop + arrowHeight - 1;
    const previousItem = [...items].reverse().find((item) => item.offsetTop < visibleTop);

    return previousItem ? Math.max(0, previousItem.offsetTop - arrowHeight) : 0;
}

type SelectScrollArrowProps = { direction: Direction; className?: string; children?: ReactNode };

function SelectScrollArrow({ direction, className, children }: SelectScrollArrowProps) {
    const listRef = useContext(SelectScrollListContext);
    const arrowRef = useRef<HTMLDivElement>(null);
    const timerRef = useRef<number | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const list = listRef?.current;
        if (!list) return;

        function updateVisibility() {
            if (!list) return;
            const maxScrollTop = list.scrollHeight - list.clientHeight;
            setIsVisible(
                direction === "up" ? list.scrollTop > 1 : list.scrollTop < maxScrollTop - 1,
            );
        }

        updateVisibility();
        list.addEventListener("scroll", updateVisibility, { passive: true });
        const resizeObserver = new ResizeObserver(updateVisibility);
        resizeObserver.observe(list);

        return () => {
            list.removeEventListener("scroll", updateVisibility);
            resizeObserver.disconnect();
        };
    }, [direction, listRef]);

    useEffect(() => () => stopStepping(), []);

    function stopStepping() {
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
        timerRef.current = null;
    }

    function step() {
        const list = listRef?.current;
        if (!list) return stopStepping();

        const arrowHeight = arrowRef.current?.offsetHeight ?? 0;
        const nextScrollTop = getNextScrollTop(list, direction, arrowHeight);
        const isAtEdge = Math.abs(nextScrollTop - list.scrollTop) < 1;

        list.scrollTo({ top: nextScrollTop });

        if (isAtEdge) return stopStepping();

        timerRef.current = window.setTimeout(step, stepMilliseconds);
    }

    function handleMouseMove(event: React.MouseEvent) {
        if ((event.movementX === 0 && event.movementY === 0) || timerRef.current !== null) return;

        timerRef.current = window.setTimeout(step, stepMilliseconds);
    }

    return (
        <div
            ref={arrowRef}
            aria-hidden="true"
            data-slot={`select-scroll-${direction}-button`}
            data-visible={isVisible || undefined}
            onMouseMove={handleMouseMove}
            onMouseLeave={stopStepping}
            className={cn(
                direction === "up"
                    ? selectScrollUpButtonClassName
                    : selectScrollDownButtonClassName,
                !isVisible && "pointer-events-none opacity-0",
                className,
            )}
        >
            {children ?? (direction === "up" ? <ChevronUp /> : <ChevronDown />)}
        </div>
    );
}

export default SelectScrollArrow;
