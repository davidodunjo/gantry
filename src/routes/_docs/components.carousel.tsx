import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    Carousel,
    CarouselContent,
    CarouselIndicators,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

const orientationOptions = ["horizontal", "vertical"] as const;
const indicatorOptions = ["dots", "none"] as const;

const slides = ["1", "2", "3", "4", "5"] as const;

const slideClassName =
    "flex aspect-square items-center justify-center rounded-xl bg-secondary text-4xl font-medium";

export const Route = createFileRoute("/_docs/components/carousel")({ component: CarouselPage });

function CarouselPage() {
    const [orientation, setOrientation] =
        useState<(typeof orientationOptions)[number]>("horizontal");
    const [indicators, setIndicators] = useState<(typeof indicatorOptions)[number]>("dots");
    const isVertical = orientation === "vertical";
    const hasIndicators = indicators === "dots";
    const rootProps = isVertical
        ? ' orientation="vertical" className="w-40"'
        : ' className="w-48 sm:w-64"';
    const contentProps = isVertical ? ' className="h-44"' : "";
    const itemsCode = slides
        .map(
            (slide) =>
                `<CarouselItem><div className="${slideClassName}">${slide}</div></CarouselItem>`,
        )
        .join("");

    return (
        <ComponentPage name="Carousel" description="Slides through content one view at a time.">
            <ComponentPlayground
                code={`<Carousel${rootProps}><CarouselContent${contentProps}>${itemsCode}</CarouselContent><CarouselPrevious /><CarouselNext />${hasIndicators ? "<CarouselIndicators />" : ""}</Carousel>`}
                tall={isVertical}
                controls={
                    <>
                        <PlaygroundControl
                            label="Orientation"
                            options={orientationOptions}
                            value={orientation}
                            onChange={setOrientation}
                        />
                        <PlaygroundControl
                            label="Indicators"
                            options={indicatorOptions}
                            value={indicators}
                            onChange={setIndicators}
                        />
                    </>
                }
            >
                <Carousel
                    orientation={orientation}
                    className={isVertical ? "w-40" : "w-48 sm:w-64"}
                >
                    <CarouselContent className={isVertical ? "h-44" : undefined}>
                        {slides.map((slide) => (
                            <CarouselItem key={slide}>
                                <div className={slideClassName}>{slide}</div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                    {hasIndicators && <CarouselIndicators />}
                </Carousel>
            </ComponentPlayground>
        </ComponentPage>
    );
}
