import {
    progressClassName,
    progressIndicatorClassName,
    progressLabelClassName,
    progressTrackClassName,
    progressValueClassName,
} from "@registry/styles/progress";
import {
    ProgressIndicator as ProgressIndicatorPrimitive,
    ProgressLabel as ProgressLabelPrimitive,
    Progress as ProgressPrimitive,
    ProgressTrack as ProgressTrackPrimitive,
    ProgressValue as ProgressValuePrimitive,
} from "@ui-sdk/react/progress";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

function Progress({ className, ...props }: Styled<ComponentProps<typeof ProgressPrimitive>>) {
    return <ProgressPrimitive className={cn(progressClassName, className)} {...props} />;
}

function ProgressTrack({
    className,
    ...props
}: Styled<ComponentProps<typeof ProgressTrackPrimitive>>) {
    return <ProgressTrackPrimitive className={cn(progressTrackClassName, className)} {...props} />;
}

function ProgressIndicator({
    className,
    ...props
}: Styled<ComponentProps<typeof ProgressIndicatorPrimitive>>) {
    return (
        <ProgressIndicatorPrimitive
            className={cn(progressIndicatorClassName, className)}
            {...props}
        />
    );
}

function ProgressLabel({
    className,
    ...props
}: Styled<ComponentProps<typeof ProgressLabelPrimitive>>) {
    return <ProgressLabelPrimitive className={cn(progressLabelClassName, className)} {...props} />;
}

function ProgressValue({
    className,
    ...props
}: Styled<ComponentProps<typeof ProgressValuePrimitive>>) {
    return <ProgressValuePrimitive className={cn(progressValueClassName, className)} {...props} />;
}

export { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue };
