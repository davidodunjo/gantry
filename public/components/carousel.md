---
title: Carousel
description: Slides through content one view at a time. A shadcn-compatible Carousel with the Untitled UI look.
base: base
component: true
---

# Carousel

Slides through content one view at a time. Gantry's Carousel keeps shadcn's parts on Embla and adds Untitled UI's indicator dots, where the current slide's dot springs into a pill.

## Quick reference

```tsx
import {
    Carousel,
    CarouselContent,
    CarouselIndicators,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

<Carousel className="w-64">
    <CarouselContent>
        {slides.map((slide) => (
            <CarouselItem key={slide.id}>
                <img
                    src={slide.src}
                    alt={slide.alt}
                    className="aspect-square rounded-xl object-cover"
                />
            </CarouselItem>
        ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
    <CarouselIndicators />
</Carousel>;
```

- Default orientation: `horizontal`. Arrow keys move one slide when focus is inside.
- The arrows sit 48px outside the carousel. Leave room on both sides, or move them with `className`.
- Each slide takes the full width. Set a `basis-*` class on `CarouselItem` to show more than one.
- `opts` passes options to Embla, and `setApi` hands you Embla's API.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/carousel
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/carousel.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add embla-carousel-react motion @untitledui/icons cn
```

2. Add Gantry's Button, which the arrows render.

3. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

4. Save the source in the [Source](#source) section as `components/ui/carousel.tsx`.

5. Update the import paths to match your project.

## Usage

### Several slides per view

```tsx
<Carousel opts={{ align: "start" }} className="w-full max-w-md">
    <CarouselContent>
        {products.map((product) => (
            <CarouselItem key={product.id} className="basis-1/2 lg:basis-1/3">
                <ProductCard product={product} />
            </CarouselItem>
        ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
</Carousel>
```

### Vertical

Give `CarouselContent` a height. The arrows move above and below.

```tsx
<Carousel orientation="vertical" className="w-40">
    <CarouselContent className="h-44">…</CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
</Carousel>
```

### Looping

```tsx
<Carousel opts={{ loop: true }}>…</Carousel>
```

### Reading the API

```tsx
const [api, setApi] = useState<CarouselApi>();

useEffect(() => {
    api?.on("select", () => setCurrent(api.selectedScrollSnap()));
}, [api]);

<Carousel setApi={setApi}>…</Carousel>;
```

### Plugins

```tsx
import Autoplay from "embla-carousel-autoplay";

<Carousel plugins={[Autoplay({ delay: 4000 })]}>…</Carousel>;
```

## API reference

### Carousel

Renders a `<div role="region" aria-roledescription="carousel">` and accepts every native `<div>` attribute.

| Prop          | Type                         | Default        | Description                                |
| ------------- | ---------------------------- | -------------- | ------------------------------------------ |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Scroll axis. Sets Embla's `axis`.          |
| `opts`        | `EmblaOptionsType`           | none           | Embla options, such as `loop` and `align`. |
| `plugins`     | `EmblaPluginType[]`          | none           | Embla plugins, such as Autoplay.           |
| `setApi`      | `(api: CarouselApi) => void` | none           | Receives Embla's API once it is ready.     |
| `className`   | `string`                     | none           | Merged last, so its classes win conflicts. |

### CarouselContent

Accepts every native `<div>` attribute, set on the inner track. The outer viewport clips the slides.

### CarouselItem

Renders a `<div role="group" aria-roledescription="slide">` and accepts every native `<div>` attribute.

### CarouselPrevious, CarouselNext

Accept every Button prop. They default to `variant="outline"` and `size="icon-xs"`, fully round, and disable themselves at either end.

### CarouselIndicators

Accepts every native `<div>` attribute. Renders one button per snap point, labelled "Go to slide n", with `aria-current` on the selected one. It sits below a horizontal carousel and beside a vertical one.

### useCarousel

Returns `api`, `orientation`, `scrollPrev`, `scrollNext`, `canScrollPrev`, `canScrollNext`, `selectedIndex` and `scrollSnaps`. Use it to build custom controls inside `Carousel`.

### Attributes

| Attribute                         | Set on   | Effect                                      |
| --------------------------------- | -------- | ------------------------------------------- |
| `data-slot="carousel"`            | Root     | Set automatically, with `data-orientation`. |
| `data-slot="carousel-content"`    | Viewport | Set automatically.                          |
| `data-slot="carousel-item"`       | Slide    | Set automatically.                          |
| `data-slot="carousel-previous"`   | Arrow    | Set automatically.                          |
| `data-slot="carousel-next"`       | Arrow    | Set automatically.                          |
| `data-slot="carousel-indicators"` | Dots     | Set automatically.                          |

## Variants

The arrows take any Button `variant`. The default is `outline`.

## Sizes

The arrows take any Button `size`. The default is `icon-xs`, 32px. Indicator dots are 8px, and the selected dot grows to 20px.

## Anatomy

```text
Carousel
├── CarouselContent
│   └── CarouselItem (one per slide)
├── CarouselPrevious
├── CarouselNext
└── CarouselIndicators (optional)
```

## States

| State          | Look                                                         |
| -------------- | ------------------------------------------------------------ |
| At either end  | That arrow is disabled at 50% opacity, unless `loop` is set. |
| Selected slide | Its dot springs from 8px to a 20px pill and to full opacity. |
| Other slides   | Dots at 20% opacity.                                         |
| Focus          | 2px `outline-ring`, offset 2px, on arrows and dots.          |

## Required tokens

```css
@theme inline {
    --color-foreground: var(--foreground);
    --color-card: var(--card);
    --color-input: var(--input);
    --color-ring: var(--ring);
}

:root {
    --foreground: #171717;
    --card: #fbfbfb;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
}

.dark {
    --foreground: #ececec;
    --card: #1a1a1a;
}
```

## Differences from shadcn

| Topic      | shadcn                               | Gantry                                                      |
| ---------- | ------------------------------------ | ----------------------------------------------------------- |
| Indicators | None                                 | `CarouselIndicators`, Untitled's dots, animated with Motion |
| Context    | No selected index                    | `useCarousel` adds `selectedIndex` and `scrollSnaps`        |
| Keys       | Left and right only                  | Up and down too when vertical                               |
| Arrow size | `icon-sm`                            | `icon-xs`, Gantry's 32px icon button                        |
| Direction  | Physical `-ml-4`, `pl-4`, `-left-12` | Logical `-ms-4`, `ps-4`, `-start-12`, so RTL works          |
| Listeners  | Leaves `reInit` attached on unmount  | Removes both listeners                                      |

## Rules

- Do give each slide's image an `alt`, or `alt=""` when a caption names it.
- Do leave 48px beside a horizontal carousel for the arrows, or move them inside.
- Do not autoplay without a way to pause.
- Do not import icons from `lucide-react`.

## Source

`components/ui/carousel.tsx`

```tsx
import { ChevronLeft, ChevronRight } from "@untitledui/icons";
import { cn } from "cn";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { motion } from "motion/react";
import {
    type ComponentProps,
    createContext,
    type KeyboardEvent,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";
import { Button } from "@/components/ui/button";
import { transitions } from "@/design/motion";

type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];

type CarouselProps = {
    opts?: CarouselOptions;
    plugins?: CarouselPlugin;
    orientation?: "horizontal" | "vertical";
    setApi?: (api: CarouselApi) => void;
};

type CarouselContextProps = {
    carouselRef: ReturnType<typeof useEmblaCarousel>[0];
    api: ReturnType<typeof useEmblaCarousel>[1];
    scrollPrev: () => void;
    scrollNext: () => void;
    canScrollPrev: boolean;
    canScrollNext: boolean;
    selectedIndex: number;
    scrollSnaps: number[];
} & CarouselProps;

const CarouselContext = createContext<CarouselContextProps | null>(null);

function useCarousel() {
    const context = useContext(CarouselContext);

    if (!context) {
        throw new Error("useCarousel must be used within a <Carousel />");
    }

    return context;
}

function Carousel({
    orientation = "horizontal",
    opts,
    setApi,
    plugins,
    className,
    children,
    ...props
}: ComponentProps<"div"> & CarouselProps) {
    const [carouselRef, api] = useEmblaCarousel(
        { ...opts, axis: orientation === "horizontal" ? "x" : "y" },
        plugins,
    );
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

    const handleSelect = useCallback((api: CarouselApi) => {
        if (!api) return;
        setCanScrollPrev(api.canScrollPrev());
        setCanScrollNext(api.canScrollNext());
        setSelectedIndex(api.selectedScrollSnap());
        setScrollSnaps(api.scrollSnapList());
    }, []);

    const scrollPrev = useCallback(() => {
        api?.scrollPrev();
    }, [api]);

    const scrollNext = useCallback(() => {
        api?.scrollNext();
    }, [api]);

    const handleKeyDown = useCallback(
        (event: KeyboardEvent<HTMLDivElement>) => {
            const previousKey = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
            const nextKey = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";

            if (event.key === previousKey) {
                event.preventDefault();
                scrollPrev();
            } else if (event.key === nextKey) {
                event.preventDefault();
                scrollNext();
            }
        },
        [orientation, scrollPrev, scrollNext],
    );

    useEffect(() => {
        if (!api || !setApi) return;
        setApi(api);
    }, [api, setApi]);

    useEffect(() => {
        if (!api) return;
        handleSelect(api);
        api.on("reInit", handleSelect);
        api.on("select", handleSelect);

        return () => {
            api.off("reInit", handleSelect);
            api.off("select", handleSelect);
        };
    }, [api, handleSelect]);

    return (
        <CarouselContext.Provider
            value={{
                carouselRef,
                api,
                opts,
                orientation,
                scrollPrev,
                scrollNext,
                canScrollPrev,
                canScrollNext,
                selectedIndex,
                scrollSnaps,
            }}
        >
            <div
                onKeyDownCapture={handleKeyDown}
                className={cn("relative", className)}
                role="region"
                aria-roledescription="carousel"
                data-slot="carousel"
                data-orientation={orientation}
                {...props}
            >
                {children}
            </div>
        </CarouselContext.Provider>
    );
}

function CarouselContent({ className, ...props }: ComponentProps<"div">) {
    const { carouselRef, orientation } = useCarousel();

    return (
        <div ref={carouselRef} className="overflow-hidden" data-slot="carousel-content">
            <div
                className={cn(
                    "flex",
                    orientation === "horizontal" ? "-ms-4" : "-mt-4 flex-col",
                    className,
                )}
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
            className={cn(
                "min-w-0 shrink-0 grow-0 basis-full",
                orientation === "horizontal" ? "ps-4" : "pt-4",
                className,
            )}
            {...props}
        />
    );
}

function CarouselPrevious({
    className,
    variant = "outline",
    size = "icon-xs",
    ...props
}: ComponentProps<typeof Button>) {
    const { orientation, scrollPrev, canScrollPrev } = useCarousel();

    return (
        <Button
            data-slot="carousel-previous"
            variant={variant}
            size={size}
            className={cn(
                "absolute touch-manipulation rounded-full",
                orientation === "horizontal"
                    ? "inset-y-0 -start-12 my-auto"
                    : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
                className,
            )}
            disabled={!canScrollPrev}
            onClick={scrollPrev}
            {...props}
        >
            <ChevronLeft className="rtl:rotate-180" />
            <span className="sr-only">Previous slide</span>
        </Button>
    );
}

function CarouselNext({
    className,
    variant = "outline",
    size = "icon-xs",
    ...props
}: ComponentProps<typeof Button>) {
    const { orientation, scrollNext, canScrollNext } = useCarousel();

    return (
        <Button
            data-slot="carousel-next"
            variant={variant}
            size={size}
            className={cn(
                "absolute touch-manipulation rounded-full",
                orientation === "horizontal"
                    ? "inset-y-0 -end-12 my-auto"
                    : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
                className,
            )}
            disabled={!canScrollNext}
            onClick={scrollNext}
            {...props}
        >
            <ChevronRight className="rtl:rotate-180" />
            <span className="sr-only">Next slide</span>
        </Button>
    );
}

function CarouselIndicators({ className, ...props }: ComponentProps<"div">) {
    const { api, orientation, selectedIndex, scrollSnaps } = useCarousel();
    const isVertical = orientation === "vertical";

    return (
        <div
            data-slot="carousel-indicators"
            className={cn(
                "flex items-center justify-center gap-2",
                isVertical ? "absolute inset-y-0 -end-6 flex-col" : "pt-4",
                className,
            )}
            {...props}
        >
            {scrollSnaps.map((snap, index) => (
                <button
                    key={snap}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={index === selectedIndex || undefined}
                    className="relative flex cursor-pointer rounded-full after:absolute after:-inset-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    onClick={() => api?.scrollTo(index)}
                >
                    <motion.span
                        className="block size-2 rounded-full bg-foreground"
                        initial={false}
                        animate={{
                            [isVertical ? "height" : "width"]: index === selectedIndex ? 20 : 8,
                            opacity: index === selectedIndex ? 1 : 0.2,
                        }}
                        transition={transitions.snap}
                    />
                </button>
            ))}
        </div>
    );
}

export {
    type CarouselApi,
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
    CarouselIndicators,
    useCarousel,
};
```

## Links

- Interactive page: `/components/carousel`
- shadcn Carousel: https://ui.shadcn.com/docs/components/base/carousel
- Embla Carousel: https://www.embla-carousel.com
