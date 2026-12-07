import {
    cardActionClassName,
    cardClassName,
    cardContentClassName,
    cardDescriptionClassName,
    cardFooterClassName,
    cardHeaderClassName,
    type cardSizeNames,
    cardTitleClassName,
} from "@registry/styles/card";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type CardProps = ComponentProps<"div"> & { size?: (typeof cardSizeNames)[number] };

// Card has no behaviour, so the UI SDK and Base UI versions are the same markup over shared styles.
function Card({ className, size = "default", ...props }: CardProps) {
    return (
        <div
            data-slot="card"
            data-size={size}
            className={cn(cardClassName, className)}
            {...props}
        />
    );
}

function CardHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="card-header" className={cn(cardHeaderClassName, className)} {...props} />
    );
}

function CardTitle({ className, ...props }: ComponentProps<"div">) {
    return <div data-slot="card-title" className={cn(cardTitleClassName, className)} {...props} />;
}

function CardDescription({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="card-description"
            className={cn(cardDescriptionClassName, className)}
            {...props}
        />
    );
}

function CardAction({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="card-action" className={cn(cardActionClassName, className)} {...props} />
    );
}

function CardContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="card-content" className={cn(cardContentClassName, className)} {...props} />
    );
}

function CardFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="card-footer" className={cn(cardFooterClassName, className)} {...props} />
    );
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
