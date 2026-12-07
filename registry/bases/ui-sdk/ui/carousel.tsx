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
} from "@registry/styles/carousel";
import {
    Carousel as CarouselPrimitive,
    CarouselContent as CarouselContentPrimitive,
    CarouselIndicator,
    CarouselIndicatorGroup as CarouselIndicatorGroupPrimitive,
    CarouselItem as CarouselItemPrimitive,
    CarouselNext as CarouselNextPrimitive,
    CarouselPrevious as CarouselPreviousPrimitive,
    CarouselViewport,
} from "@ui-sdk/react/carousel";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "@untitledui/icons";
import { type ComponentProps, createContext, useContext } from "react";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

// The arrows draw their chevrons from the orientation, which only the root knows.
const OrientationContext = createContext<"horizontal" | "vertical">("horizontal");

// UI SDK's Carousel, which scrolls natively with CSS snap and adds drag, loop and autoplay.
function Carousel({
    className,
    orientation = "horizontal",
    ...props
}: Styled<ComponentProps<typeof CarouselPrimitive>>) {
    return (
        <OrientationContext.Provider value={orientation}>
            <CarouselPrimitive
                orientation={orientation}
                className={cn(carouselClassName, className)}
                {...props}
            />
        </OrientationContext.Provider>
    );
}

// shadcn's CarouselContent holds the scrolling window and the row of slides in one part.
function CarouselContent({
    className,
    ...props
}: Styled<ComponentProps<typeof CarouselContentPrimitive>>) {
    return (
        <CarouselViewport className={carouselViewportClassName}>
            <CarouselContentPrimitive
                className={cn(carouselContentClassName, className)}
                {...props}
            />
        </CarouselViewport>
    );
}

function CarouselItem({
    className,
    ...props
}: Styled<ComponentProps<typeof CarouselItemPrimitive>>) {
    return <CarouselItemPrimitive className={cn(carouselItemClassName, className)} {...props} />;
}

function CarouselPrevious({
    className,
    ...props
}: Styled<ComponentProps<typeof CarouselPreviousPrimitive>>) {
    const orientation = useContext(OrientationContext);
    const Icon = orientation === "vertical" ? ChevronUp : ChevronLeft;

    return (
        <CarouselPreviousPrimitive
            aria-label="Previous slide"
            className={cn(carouselArrowClassName, carouselPreviousClassName, className)}
            {...props}
        >
            <Icon aria-hidden="true" className="rtl:rotate-180" />
        </CarouselPreviousPrimitive>
    );
}

function CarouselNext({
    className,
    ...props
}: Styled<ComponentProps<typeof CarouselNextPrimitive>>) {
    const orientation = useContext(OrientationContext);
    const Icon = orientation === "vertical" ? ChevronDown : ChevronRight;

    return (
        <CarouselNextPrimitive
            aria-label="Next slide"
            className={cn(carouselArrowClassName, carouselNextClassName, className)}
            {...props}
        >
            <Icon aria-hidden="true" className="rtl:rotate-180" />
        </CarouselNextPrimitive>
    );
}

// One dot per page: pass `count`, the number of pages (slides, at one slide a page).
function CarouselIndicators({
    count,
    className,
    ...props
}: Styled<Omit<ComponentProps<typeof CarouselIndicatorGroupPrimitive>, "children">> & {
    count: number;
}) {
    return (
        <CarouselIndicatorGroupPrimitive
            aria-label="Choose a slide"
            className={cn(carouselIndicatorGroupClassName, className)}
            {...props}
        >
            {Array.from({ length: count }, (_, index) => (
                <CarouselIndicator
                    // oxlint-disable-next-line react/no-array-index-key
                    key={index}
                    page={index + 1}
                    aria-label={`Slide ${index + 1}`}
                    className={carouselIndicatorClassName}
                />
            ))}
        </CarouselIndicatorGroupPrimitive>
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
