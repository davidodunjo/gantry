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

const bottomThreshold = 24;

type MessageScrollerContextValue = {
    isAtBottom: boolean;
    scrollToBottom: () => void;
};

const MessageScrollerContext = createContext<MessageScrollerContextValue | null>(null);

function useMessageScroller() {
    const context = use(MessageScrollerContext);
    if (!context) throw new Error("useMessageScroller must be used inside <MessageScroller>.");
    return context;
}

type MessageScrollerRootProps = ComponentProps<"div"> & {
    jump?: ReactNode;
    "aria-label"?: string;
};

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
