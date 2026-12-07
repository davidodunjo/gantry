/* oxlint-disable shadcn/no-raw-colors, shadcn/no-inline-styles -- A payment card is artwork: fixed colours, and a width that scales the whole face with a transform. */
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import {
    creditCardColorLogoVariants,
    creditCardStripVariants,
    creditCardStyles,
    type creditCardVariantNames,
    creditCardVerticalStripVariants,
} from "./credit-card";
import { MastercardIcon, MastercardIconWhite, PaypassIcon } from "./credit-card-icons";

type CreditCardProps = Omit<ComponentProps<"div">, "children"> & {
    company?: string;
    cardNumber?: string;
    cardHolder?: string;
    cardExpiration?: string;
    variant?: (typeof creditCardVariantNames)[number];
    // Width in px. The card is drawn at 316x190 and scaled, so type and spacing scale with it.
    width?: number;
};

const originalWidth = 316;
const originalHeight = 190;

const includes = (list: readonly string[], value: string) => list.includes(value);

// Untitled's credit card, scaled with a CSS transform. Weights are 500 (Untitled's 600) per Gantry's
// rule. No behaviour, so both bases re-export this markup.
function CreditCard({
    company = "Untitled.",
    cardNumber = "1234 1234 1234 1234",
    cardHolder = "OLIVIA RHYE",
    cardExpiration = "06/28",
    variant = "brand-dark",
    className,
    width,
    ...props
}: CreditCardProps) {
    const scale = width ? width / originalWidth : 1;
    const look = creditCardStyles[variant];

    return (
        <div
            data-slot="credit-card"
            data-variant={variant}
            style={{ width: originalWidth * scale, height: originalHeight * scale }}
            className={cn("relative flex", className)}
            {...props}
        >
            <div
                style={{
                    transform: `scale(${scale})`,
                    width: originalWidth,
                    height: originalHeight,
                }}
                className={cn(
                    "absolute top-0 left-0 flex origin-top-left flex-col justify-between overflow-hidden rounded-2xl p-4",
                    look.root,
                )}
            >
                {includes(creditCardStripVariants, variant) && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-1/2 bg-neutral-800" />
                )}
                {includes(creditCardVerticalStripVariants, variant) && (
                    <div className="pointer-events-none absolute inset-y-0 right-22 left-0 z-0 bg-neutral-800" />
                )}
                {variant === "transparent-gradient" && (
                    <div className="absolute -top-4 -left-4 grid grid-cols-2 blur-3xl">
                        <div className="size-20 rounded-tl-full bg-pink-500 opacity-30" />
                        <div className="size-20 rounded-tr-full bg-orange-500 opacity-50" />
                        <div className="size-20 rounded-bl-full bg-blue-500 opacity-30" />
                        <div className="size-20 rounded-br-full bg-green-500 opacity-30" />
                    </div>
                )}

                <div className="relative flex items-start justify-between px-1 pt-1">
                    <div className={cn("text-base leading-[normal] font-medium", look.company)}>
                        {company}
                    </div>
                    <PaypassIcon className={look.paypassIcon} />
                </div>

                <div className="relative flex items-end justify-between gap-3">
                    <div className="flex min-w-0 flex-col gap-2">
                        <div className="flex items-end gap-1">
                            <p
                                className={cn(
                                    "text-xs leading-snug font-medium tracking-[0.6px] break-words uppercase",
                                    look.footerText,
                                )}
                            >
                                {cardHolder}
                            </p>
                            <p
                                className={cn(
                                    "ml-auto text-right text-xs leading-[normal] font-medium tracking-[0.6px] tabular-nums",
                                    look.footerText,
                                )}
                            >
                                {cardExpiration}
                            </p>
                        </div>
                        <div
                            className={cn(
                                "text-base leading-[normal] font-medium tracking-[1px] tabular-nums",
                                look.footerText,
                            )}
                        >
                            {cardNumber}
                            {/* Keeps the line's height when there is no number yet. */}
                            <span className="pointer-events-none invisible inline-block w-0 max-w-0 opacity-0">
                                1
                            </span>
                        </div>
                    </div>

                    <div
                        className={cn(
                            "flex h-8 w-11.5 shrink-0 items-center justify-center rounded",
                            look.cardTypeRoot,
                        )}
                    >
                        {includes(creditCardColorLogoVariants, variant) ? (
                            <MastercardIcon />
                        ) : (
                            <MastercardIconWhite />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export { CreditCard };
