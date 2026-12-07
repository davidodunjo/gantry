import { createFileRoute } from "@tanstack/react-router";
import CarouselDemoPreview, {
    carouselDemoIndicators,
    carouselDemoOrientations,
} from "@/components/carousel-demo/CarouselDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/carousel")({ component: CarouselPage });

function CarouselPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        orientation: { options: carouselDemoOrientations, initial: "horizontal" },
        indicators: { options: carouselDemoIndicators, initial: "dots" },
    });

    return (
        <ComponentPage
            name="Carousel"
            description="Pages through slides one view at a time, by swipe, arrow buttons, dots or arrow keys."
            playground={playground}
        >
            <CarouselDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
