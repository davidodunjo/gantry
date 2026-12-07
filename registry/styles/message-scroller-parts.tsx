import {
    type ComponentProps,
    createContext,
    type ReactNode,
    use,
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import { cn } from "@/lib/utils";
import {
    messageScrollerClassName,
    messageScrollerContentClassName,
    messageScrollerViewportClassName,
} from "./message-scroller";

// How close to the bottom still counts as "at the bottom", in pixels.
const bottomThreshold = 24;

type MessageScrollerContextValue = {
    isAtBottom: boolean;
    scrollToBottom: () => void;
};

const MessageScrollerContext = createContext<MessageScrollerContextValue | null>(null);

// Reads whether the reader is at the bottom, and a function that takes them there.
function useMessageScroller() {
    const context = use(MessageScrollerContext);
    if (!context) throw new Error("useMessageScroller must be used inside <MessageScroller>.");
    return context;
}

type MessageScrollerRootProps = ComponentProps<"div"> & {
    // The jump button, rendered over the bottom edge. Each base supplies its own.
    jump?: ReactNode;
    "aria-label"?: string;
};

// The behaviour, shared by both bases: it follows new content while the reader is at the bottom,
// leaves them where they are once they scroll up, and tells the jump button which it is.
function MessageScrollerRoot({
    className,
    children,
    jump,
    "aria-label": label = "Conversation",
    ...props
}: MessageScrollerRootProps) {
    const viewportRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const isStuckRef = useRef(true);
    const [isAtBottom, setIsAtBottom] = useState(true);

    const scrollToBottom = useCallback(() => {
        const viewport = viewportRef.current;
        if (!viewport) return;
        const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        viewport.scrollTo({ top: viewport.scrollHeight, behavior: isReduced ? "auto" : "smooth" });
    }, []);

    useEffect(() => {
        const viewport = viewportRef.current;
        const content = contentRef.current;
        if (!viewport || !content) return;

        viewport.scrollTop = viewport.scrollHeight;
        const observer = new ResizeObserver(() => {
            if (isStuckRef.current) viewport.scrollTop = viewport.scrollHeight;
        });
        observer.observe(content);
        return () => observer.disconnect();
    }, []);

    function handleScroll() {
        const viewport = viewportRef.current;
        if (!viewport) return;
        const distance = viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight;
        const atBottom = distance <= bottomThreshold;
        isStuckRef.current = atBottom;
        setIsAtBottom(atBottom);
    }

    return (
        <MessageScrollerContext value={{ isAtBottom, scrollToBottom }}>
            <div
                data-slot="message-scroller"
                className={cn(messageScrollerClassName, className)}
                {...props}
            >
                <div
                    ref={viewportRef}
                    data-slot="message-scroller-viewport"
                    role="log"
                    aria-label={label}
                    aria-live="polite"
                    aria-relevant="additions"
                    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scroll region must be reachable by keyboard
                    tabIndex={0}
                    className={messageScrollerViewportClassName}
                    onScroll={handleScroll}
                >
                    <div ref={contentRef} className={messageScrollerContentClassName}>
                        {children}
                    </div>
                </div>
                {jump}
            </div>
        </MessageScrollerContext>
    );
}

export { MessageScrollerRoot, useMessageScroller };
