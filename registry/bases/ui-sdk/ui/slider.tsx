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

type Styled<Props> = Omit<Props, "className"> & { className?: string };

type SliderProps = Styled<ComponentProps<typeof SliderPrimitive>> & {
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
            thumbAlignment="edge"
            aria-label={ariaLabel}
            className={cn(sliderClassName, className)}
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
