import { cva } from "class-variance-authority";

export const alertVariantNames = ["default", "destructive"] as const;

export const alertVariants = cva(
    "relative grid w-full grid-cols-[0_1fr] items-start gap-y-1 rounded-xl bg-card px-4 py-3 text-sm shadow-xs ring-1 ring-border has-[>svg]:grid-cols-[1.25rem_1fr] has-[>svg]:gap-x-3 [&>svg]:size-5 [&>svg]:translate-y-px",
    {
        variants: {
            variant: {
                default: "text-secondary-foreground [&>svg]:text-muted-foreground",
                destructive:
                    "text-secondary-foreground ring-destructive/40 *:data-[slot=alert-title]:text-destructive [&>svg]:text-destructive",
            },
        },
        defaultVariants: { variant: "default" },
    },
);

export const alertTitleClassName = "col-start-2 text-sm font-medium text-foreground";

export const alertDescriptionClassName = "col-start-2 text-sm text-secondary-foreground";

export const alertActionClassName = "absolute top-2 right-2";
