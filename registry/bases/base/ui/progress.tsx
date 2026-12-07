import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import {
    progressClassName,
    progressIndicatorClassName,
    progressLabelClassName,
    progressTrackClassName,
    progressValueClassName,
} from "@registry/styles/progress";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

function Progress({ className, ...props }: Styled<ProgressPrimitive.Root.Props>) {
    return (
        <ProgressPrimitive.Root
            data-slot="progress"
            className={cn(progressClassName, className)}
            {...props}
        />
    );
}

function ProgressTrack({ className, ...props }: Styled<ProgressPrimitive.Track.Props>) {
    return (
        <ProgressPrimitive.Track
            data-slot="progress-track"
            className={cn(progressTrackClassName, className)}
            {...props}
        />
    );
}

function ProgressIndicator({ className, ...props }: Styled<ProgressPrimitive.Indicator.Props>) {
    return (
        <ProgressPrimitive.Indicator
            data-slot="progress-indicator"
            className={cn(progressIndicatorClassName, className)}
            {...props}
        />
    );
}

function ProgressLabel({ className, ...props }: Styled<ProgressPrimitive.Label.Props>) {
    return (
        <ProgressPrimitive.Label
            data-slot="progress-label"
            className={cn(progressLabelClassName, className)}
            {...props}
        />
    );
}

function ProgressValue({ className, ...props }: Styled<ProgressPrimitive.Value.Props>) {
    return (
        <ProgressPrimitive.Value
            data-slot="progress-value"
            className={cn(progressValueClassName, className)}
            {...props}
        />
    );
}

export { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue };
