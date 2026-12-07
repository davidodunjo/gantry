import {
    carouselArrowClassName,
    carouselClassName,
    carouselContentClassName,
    carouselIndicatorClassName,
    carouselIndicatorGroupClassName,
    carouselItemClassName,
    carouselNextClassName,
    carouselPreviousClassName,
    carouselViewportClassName,
    type CarouselOrientation,
} from "@registry/styles/carousel";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "@untitledui/icons";
import {
    type ComponentProps,
    createContext,
    type KeyboardEvent,
    useContext,
    useEffect,
    useState,
} from "react";
import { cn } from "@/lib/utils";

// Base UI has no carousel, so this one is hand-built on native scrolling: the viewport scrolls and
// snaps with CSS, slides report how much of them is in view, and the arrows and dots move the
// viewport with scrollIntoView. It has no drag-with-mouse, loop or autoplay (UI SDK's does).
type CarouselContextValue = {
    orientation: CarouselOrientation;
    setViewport: (element: HTMLElement | null) => void;
    viewport: HTMLElement | null;
    count: number;
    page: number;
    canPrevious: boolean;
    canNext: boolean;
    scrollTo: (index: number) => void;
    previous: () => void;
    next: () => void;
};

const CarouselContext = createContext<CarouselContextValue | null>(null);

function useCarousel() {
    const context = useContext(CarouselContext);
    if (!context) throw new Error("Carousel parts must be inside a Carousel.");
    return context;
}

function Carousel({
    className,
    orientation = "horizontal",
    onKeyDownCapture,
    ...props
}: ComponentProps<"div"> & { orientation?: CarouselOrientation }) {
    const [viewport, setViewport] = useState<HTMLElement | null>(null);
    const [slides, setSlides] = useState<HTMLElement[]>([]);
    const [visible, setVisible] = useState<number[]>([0]);

    // Keep the slide list current and label each one "2 of 5".
    useEffect(() => {
        const content = viewport?.firstElementChild;
        if (!viewport || !content) return;
        const collect = () => {
            const found = Array.from(
                viewport.querySelectorAll<HTMLElement>('[data-slot="carousel-item"]'),
            );
            found.forEach((slide, index) =>
                slide.setAttribute("aria-label", `${index + 1} of ${found.length}`),
            );
            setSlides(found);
        };
        collect();
        const observer = new MutationObserver(collect);
        observer.observe(content, { childList: true });
        return () => observer.disconnect();
    }, [viewport]);

    // A slide counts as in view once half of it shows.
    useEffect(() => {
        if (!viewport || slides.length === 0) return;
        const seen = new Set<number>();
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    const index = slides.indexOf(entry.target as HTMLElement);
                    if (entry.intersectionRatio >= 0.5) seen.add(index);
                    else seen.delete(index);
                }
                setVisible([...seen].sort((a, b) => a - b));
            },
            { root: viewport, threshold: [0, 0.5, 1] },
        );
        slides.forEach((slide) => observer.observe(slide));
        return () => observer.disconnect();
    }, [viewport, slides]);

    const count = slides.length;
    const page = visible[0] ?? 0;
    const perPage = Math.max(visible.length, 1);
    const canPrevious = page > 0;
    const canNext = (visible.at(-1) ?? 0) < count - 1;

    function scrollTo(index: number) {
        const slide = slides[Math.min(Math.max(index, 0), count - 1)];
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        slide?.scrollIntoView({
            behavior: reduced ? "auto" : "smooth",
            inline: orientation === "horizontal" ? "start" : "nearest",
            block: orientation === "vertical" ? "start" : "nearest",
        });
    }

    function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        onKeyDownCapture?.(event);
        if (event.defaultPrevented || !viewport || event.target !== viewport) return;
        const rtl = getComputedStyle(viewport).direction === "rtl";
        const forward = orientation === "vertical" ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight";
        const backward = orientation === "vertical" ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft";
        if (event.key === forward) {
            event.preventDefault();
            scrollTo(page + perPage);
        } else if (event.key === backward) {
            event.preventDefault();
            scrollTo(page - perPage);
        }
    }

    return (
        <CarouselContext.Provider
            value={{
                orientation,
                viewport,
                setViewport,
                count,
                page,
                canPrevious,
                canNext,
                scrollTo,
                previous: () => scrollTo(page - perPage),
                next: () => scrollTo(page + perPage),
            }}
        >
            <div
                role="region"
                aria-roledescription="carousel"
                data-slot="carousel"
                data-orientation={orientation}
                className={cn(carouselClassName, className)}
                onKeyDownCapture={handleKeyDown}
                {...props}
            />
        </CarouselContext.Provider>
    );
}

// shadcn's CarouselContent holds the scrolling window and the row of slides in one part.
function CarouselContent({ className, ...props }: ComponentProps<"div">) {
    const { orientation, setViewport } = useCarousel();

    // The viewport takes focus so the arrow keys can page it, as UI SDK's does.
    return (
        <div
            ref={setViewport}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
            data-slot="carousel-viewport"
            data-orientation={orientation}
            className={cn(
                carouselViewportClassName,
                "snap-x snap-mandatory overflow-x-auto overscroll-x-contain data-[orientation=vertical]:snap-y data-[orientation=vertical]:overflow-x-hidden data-[orientation=vertical]:overflow-y-auto data-[orientation=vertical]:overscroll-y-contain",
            )}
        >
            <div
                data-slot="carousel-content"
                data-orientation={orientation}
                className={cn(carouselContentClassName, className)}
                {...props}
            />
        </div>
    );
}

function CarouselItem({ className, ...props }: ComponentProps<"div">) {
    const { orientation } = useCarousel();

    return (
        <div
            role="group"
            aria-roledescription="slide"
            data-slot="carousel-item"
            data-orientation={orientation}
            className={cn(carouselItemClassName, "snap-start", className)}
            {...props}
        />
    );
}

function CarouselPrevious({ className, ...props }: ComponentProps<"button">) {
    const { orientation, canPrevious, previous } = useCarousel();
    const Icon = orientation === "vertical" ? ChevronUp : ChevronLeft;

    return (
        <button
            type="button"
            aria-label="Previous slide"
            aria-disabled={!canPrevious || undefined}
            data-slot="carousel-previous"
            data-disabled={!canPrevious || undefined}
            className={cn(carouselArrowClassName, carouselPreviousClassName, className)}
            onClick={() => canPrevious && previous()}
            {...props}
        >
            <Icon aria-hidden="true" className="rtl:rotate-180" />
        </button>
    );
}

function CarouselNext({ className, ...props }: ComponentProps<"button">) {
    const { orientation, canNext, next } = useCarousel();
    const Icon = orientation === "vertical" ? ChevronDown : ChevronRight;

    return (
        <button
            type="button"
            aria-label="Next slide"
            aria-disabled={!canNext || undefined}
            data-slot="carousel-next"
            data-disabled={!canNext || undefined}
            className={cn(carouselArrowClassName, carouselNextClassName, className)}
            onClick={() => canNext && next()}
            {...props}
        >
            <Icon aria-hidden="true" className="rtl:rotate-180" />
        </button>
    );
}

// One dot per page: pass `count`, the number of pages (slides, at one slide a page). Arrow keys
// move between the dots and show their slide.
function CarouselIndicators({
    count,
    className,
    ...props
}: Omit<ComponentProps<"div">, "children"> & { count: number }) {
    const { page, scrollTo } = useCarousel();

    function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
        if (!keys.includes(event.key)) return;
        event.preventDefault();
        const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
        const step =
            event.key === "ArrowRight"
                ? rtl
                    ? -1
                    : 1
                : event.key === "ArrowLeft"
                  ? rtl
                      ? 1
                      : -1
                  : 0;
        const target =
            event.key === "Home"
                ? 0
                : event.key === "End"
                  ? count - 1
                  : Math.min(Math.max(page + step, 0), count - 1);
        scrollTo(target);
        event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[target]?.focus();
    }

    return (
        <div
            role="tablist"
            tabIndex={-1}
            aria-label="Choose a slide"
            data-slot="carousel-indicator-group"
            className={cn(carouselIndicatorGroupClassName, className)}
            onKeyDown={handleKeyDown}
            {...props}
        >
            {Array.from({ length: count }, (_, index) => (
                <button
                    // oxlint-disable-next-line react/no-array-index-key
                    key={index}
                    type="button"
                    role="tab"
                    aria-label={`Slide ${index + 1}`}
                    aria-selected={index === page}
                    tabIndex={index === page ? 0 : -1}
                    data-slot="carousel-indicator"
                    data-selected={index === page || undefined}
                    className={carouselIndicatorClassName}
                    onClick={() => scrollTo(index)}
                />
            ))}
        </div>
    );
}

export {
    Carousel,
    CarouselContent,
    CarouselIndicators,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
};
