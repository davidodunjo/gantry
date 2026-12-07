import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import {
    sliderClassName,
    sliderControlClassName,
    sliderIndicatorClassName,
    sliderThumbClassName,
    sliderTrackClassName,
} from "@registry/styles/slider";
import { cn } from "@/lib/utils";

type SliderProps = Omit<SliderPrimitive.Root.Props, "className"> & {
    className?: string;
    // Names for each thumb of a range, which every thumb needs. Defaults to Minimum and Maximum.
    thumbLabels?: string[];
};

function Slider({
    className,
    defaultValue,
    value,
    thumbLabels,
    "aria-label": ariaLabel,
    ...props
}: SliderProps) {
    const current = value ?? defaultValue;
    const count = Array.isArray(current) ? current.length : 1;
    const labels = thumbLabels ?? (count === 2 ? ["Minimum", "Maximum"] : []);

    return (
        <SliderPrimitive.Root
            data-slot="slider"
            defaultValue={defaultValue}
            value={value}
            thumbAlignment="edge"
            className={cn(sliderClassName, className)}
            {...props}
        >
            <SliderPrimitive.Control className={sliderControlClassName}>
                <SliderPrimitive.Track data-slot="slider-track" className={sliderTrackClassName}>
                    <SliderPrimitive.Indicator
                        data-slot="slider-range"
                        className={sliderIndicatorClassName}
                    />
                </SliderPrimitive.Track>
                {Array.from({ length: count }, (_, index) => (
                    <SliderPrimitive.Thumb
                        key={index}
                        data-slot="slider-thumb"
                        index={index}
                        aria-label={count === 1 ? ariaLabel : labels[index]}
                        className={sliderThumbClassName}
                    />
                ))}
            </SliderPrimitive.Control>
        </SliderPrimitive.Root>
    );
}

export { Slider };
