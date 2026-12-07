import * as BaseCarousel from "@registry/bases/base/ui/carousel";
import * as UiSdkCarousel from "@registry/bases/ui-sdk/ui/carousel";
import type { CarouselOrientation } from "@registry/styles/carousel";
import type { ComponentBase } from "@/configs/componentBases";

export const carouselDemoOrientations = ["horizontal", "vertical"] as const;
export const carouselDemoIndicators = ["dots", "none"] as const;

type CarouselDemoPreviewProps = {
    base: ComponentBase;
    orientation: CarouselOrientation;
    indicators: (typeof carouselDemoIndicators)[number];
};

const slides = [
    { title: "Dunes", note: "Golden hour on the ridge" },
    { title: "Forest", note: "Morning fog through the pines" },
    { title: "Glacier", note: "A blue wall at the fjord's end" },
    { title: "Canyon", note: "Red rock after the storm" },
    { title: "Meadow", note: "Wildflowers in late June" },
];

function CarouselDemoPreview({ base, orientation, indicators }: CarouselDemoPreviewProps) {
    const {
        Carousel,
        CarouselContent,
        CarouselIndicators,
        CarouselItem,
        CarouselNext,
        CarouselPrevious,
    } = base === "base" ? BaseCarousel : UiSdkCarousel;
    const isVertical = orientation === "vertical";

    return (
        <Carousel
            aria-label="Photos"
            orientation={orientation}
            className={isVertical ? "h-56 w-80 max-w-full" : "w-96 max-w-full"}
        >
            <CarouselContent>
                {slides.map((slide) => (
                    <CarouselItem key={slide.title}>
                        <div className="flex h-full min-h-44 flex-col justify-end gap-0.5 rounded-xl bg-muted p-4 ring-1 ring-border ring-inset">
                            <p className="text-base font-medium text-foreground">{slide.title}</p>
                            <p className="text-sm text-muted-foreground">{slide.note}</p>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
            {!isVertical && indicators === "dots" && <CarouselIndicators count={slides.length} />}
        </Carousel>
    );
}

export default CarouselDemoPreview;
