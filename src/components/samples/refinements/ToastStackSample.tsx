import { Button } from "@registry/bases/ui-sdk/ui/button";
import {
    toastBodyClassName,
    toastContentClassName,
    toastDescriptionClassName,
    toastSurfaceClassName,
    toastTextClassName,
    toastTitleClassName,
    toastViewportClassName,
} from "@registry/styles/toast";
import { XClose } from "@untitledui/icons";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import SampleSection from "@/components/samples/duet/SampleSection";
import SampleStage from "@/components/samples/refinements/SampleStage";
import SampleSwitch from "@/components/samples/refinements/SampleSwitch";
import { cn } from "@/lib/utils";

type ToastItem = {
    id: number;
    title: string;
    description: string;
    remaining: number;
    isLeaving: boolean;
};

const duration = 6000;
const gap = 8;
// Collapsed, each older toast peeks this far above the one in front and shrinks a little.
const peek = 10;
const visibleBehind = 3;
const messages = [
    ["Changes saved", "Atlas was saved a moment ago."],
    ["Invite sent", "Maya will get an email shortly."],
    ["Export ready", "atlas-tokens.json is in Downloads."],
    ["Branch merged", "revamp was merged into main."],
    ["Comment added", "Leo replied on Button."],
] as const;

function ToastStackSample() {
    const [isStacked, setIsStacked] = useState(true);
    const [pausesTimers, setPausesTimers] = useState(true);
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const [isHovered, setIsHovered] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [isTabHidden, setIsTabHidden] = useState(false);
    const [heights, setHeights] = useState<Record<number, number>>({});
    const nextIdRef = useRef(0);
    const observerRef = useRef<ResizeObserver | null>(null);

    const isExpanded = !isStacked || isHovered || isFocused;
    const pauseReason = !pausesTimers
        ? null
        : isTabHidden
          ? "the tab is hidden"
          : isHovered
            ? "the pointer is on the stack"
            : isFocused
              ? "focus is in the stack"
              : null;

    useEffect(() => {
        const update = () => setIsTabHidden(document.hidden);
        document.addEventListener("visibilitychange", update);
        return () => document.removeEventListener("visibilitychange", update);
    }, []);

    // One clock for every toast. It stops while paused, so each toast keeps the time it had left.
    useEffect(() => {
        if (pauseReason || toasts.length === 0) return;
        const step = 100;
        const timer = window.setInterval(() => {
            setToasts((current) =>
                current.map((toast) =>
                    toast.isLeaving
                        ? toast
                        : {
                              ...toast,
                              remaining: toast.remaining - step,
                              isLeaving: toast.remaining <= step,
                          },
                ),
            );
        }, step);
        return () => window.clearInterval(timer);
    }, [pauseReason, toasts.length]);

    // Leaving toasts fade for 200ms, then go.
    useEffect(() => {
        if (!toasts.some((toast) => toast.isLeaving)) return;
        const timer = window.setTimeout(
            () => setToasts((current) => current.filter((toast) => !toast.isLeaving)),
            200,
        );
        return () => window.clearTimeout(timer);
    }, [toasts]);

    // Each toast's natural height, kept current, so the stack can lay them out and size itself.
    function observe(id: number, element: HTMLDivElement | null) {
        if (!element) return;
        observerRef.current ??= new ResizeObserver((records) => {
            setHeights((current) => {
                const next = { ...current };
                for (const record of records) {
                    const target = record.target as HTMLElement;
                    next[Number(target.dataset.toastId)] = target.offsetHeight;
                }
                return next;
            });
        });
        element.dataset.toastId = String(id);
        // Measured now too: the observer only reports once the page paints.
        const height = element.offsetHeight;
        setHeights((current) => (current[id] === height ? current : { ...current, [id]: height }));
        observerRef.current.observe(element);
        return () => observerRef.current?.unobserve(element);
    }

    function addToast() {
        const id = nextIdRef.current++;
        const [title, description] = messages[id % messages.length];
        setToasts((current) => [
            { id, title, description, remaining: duration, isLeaving: false },
            ...current,
        ]);
    }

    function dismiss(id: number) {
        setToasts((current) =>
            current.map((toast) => (toast.id === id ? { ...toast, isLeaving: true } : toast)),
        );
    }

    // A leaving toast keeps its slot while it fades, so nothing jumps until it is gone.
    const slotHeights = toasts.map((toast) => heights[toast.id] ?? 0);
    const frontHeight = slotHeights[0] ?? 0;
    // How far each live toast sits above the bottom when fanned out.
    const fannedOffsets = slotHeights.map((_, index) =>
        slotHeights.slice(0, index).reduce((sum, height) => sum + height + gap, 0),
    );
    const stackHeight = isExpanded
        ? Math.max(
              0,
              slotHeights.reduce((sum, height) => sum + height + gap, -gap),
          )
        : frontHeight + peek * Math.max(0, Math.min(toasts.length, visibleBehind) - 1);

    return (
        <SampleSection
            title="5. Toast: a stack, not a tower"
            bet="Toasts collapse into one card with older ones peeking behind; hovering fans them out, and timers wait while you read."
        >
            <SampleStage
                controls={
                    <>
                        <SampleSwitch
                            label="Stack"
                            checked={isStacked}
                            onCheckedChange={setIsStacked}
                        />
                        <SampleSwitch
                            label="Pause timers"
                            checked={pausesTimers}
                            onCheckedChange={setPausesTimers}
                        />
                    </>
                }
                status={
                    toasts.length === 0
                        ? "Add a few, then hover or Tab into the stack at the bottom right."
                        : pauseReason
                          ? `Timers paused: ${pauseReason}.`
                          : "Timers running: each toast lasts 6 seconds."
                }
            >
                <Button variant="outline" onClick={addToast}>
                    Show a toast
                </Button>
            </SampleStage>

            <section
                aria-label="Notifications"
                className={cn(
                    toastViewportClassName,
                    "h-(--stack-height) transition-[height] duration-400 ease-[cubic-bezier(0.21,1.02,0.73,1)]",
                )}
                style={{ "--stack-height": `${stackHeight}px` } as CSSProperties}
            >
                <div
                    role="presentation"
                    onPointerEnter={(event) => event.pointerType === "mouse" && setIsHovered(true)}
                    onPointerLeave={() => setIsHovered(false)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
                    }}
                    onKeyDown={(event) => {
                        const id = (event.target as HTMLElement).closest<HTMLElement>(
                            "[data-toast]",
                        )?.dataset.toast;
                        if (event.key === "Escape" && id) dismiss(Number(id));
                    }}
                    className="size-full"
                >
                    <ol className="relative size-full">
                        {toasts.map((toast) => {
                            const index = toasts.indexOf(toast);
                            const isFront = index === 0;
                            const y = isExpanded ? -(fannedOffsets[index] ?? 0) : -index * peek;
                            const isHidden =
                                toast.isLeaving || (!isExpanded && index >= visibleBehind);
                            const isClipped = !isExpanded && !isFront && frontHeight > 0;

                            return (
                                <li
                                    key={toast.id}
                                    data-toast={toast.id}
                                    aria-hidden={toast.isLeaving || undefined}
                                    className={cn(
                                        toastSurfaceClassName,
                                        "absolute inset-x-0 bottom-0 z-(--toast-z) origin-bottom translate-y-(--toast-y) scale-(--toast-scale) overflow-hidden transition-[translate,scale,opacity,height] duration-400 ease-[cubic-bezier(0.21,1.02,0.73,1)] starting:translate-y-full starting:opacity-0",
                                        isHidden && "opacity-0",
                                        isClipped && "h-(--front-height)",
                                    )}
                                    style={
                                        {
                                            "--toast-z": 100 - Math.max(index, 0),
                                            "--toast-y": `${y}px`,
                                            "--toast-scale": isExpanded ? 1 : 1 - index * 0.05,
                                            "--front-height": `${frontHeight}px`,
                                        } as CSSProperties
                                    }
                                >
                                    <div
                                        ref={(element) => observe(toast.id, element)}
                                        className={cn(
                                            toastContentClassName,
                                            "h-auto transition-opacity duration-200",
                                            isClipped && "opacity-0",
                                        )}
                                    >
                                        <div className={toastBodyClassName}>
                                            <div className={toastTextClassName}>
                                                <p className={toastTitleClassName}>{toast.title}</p>
                                                <p className={toastDescriptionClassName}>
                                                    {toast.description}
                                                </p>
                                            </div>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="icon-xs"
                                            aria-label={`Dismiss: ${toast.title}`}
                                            className="absolute top-2 right-2"
                                            onClick={() => dismiss(toast.id)}
                                        >
                                            <XClose />
                                        </Button>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </section>
        </SampleSection>
    );
}

export default ToastStackSample;
