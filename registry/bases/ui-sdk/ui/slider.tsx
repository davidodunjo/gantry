import {
    sliderClassName,
    sliderControlClassName,
    sliderIndicatorClassName,
    sliderThumbClassName,
    sliderTrackClassName,
} from "@registry/styles/slider";
import {
    Slider as SliderPrimitive,
    SliderControl,
    SliderIndicator,
    SliderThumb,
    SliderTrack,
} from "@ui-sdk/react/slider";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SliderProps = Omit<ComponentProps<typeof SliderPrimitive>, "className"> & {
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
        <SliderPrimitive
            defaultValue={defaultValue}
            value={value}
            className={cn(sliderClassName, className)}
            thumbAlignment="edge"
            aria-label={ariaLabel}
            {...props}
        >
            <SliderControl className={sliderControlClassName}>
                <SliderTrack className={sliderTrackClassName}>
                    <SliderIndicator className={sliderIndicatorClassName} />
                    {Array.from({ length: count }, (_, index) => (
                        <SliderThumb
                            key={index}
                            index={index}
                            aria-label={count === 1 ? ariaLabel : labels[index]}
                            className={sliderThumbClassName}
                        />
                    ))}
                </SliderTrack>
            </SliderControl>
        </SliderPrimitive>
    );
}

export { Slider };
