import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import ColorSwatch from "@/components/design-tokens/ColorSwatch";
import MotionSample from "@/components/design-tokens/MotionSample";
import TokenSection from "@/components/design-tokens/TokenSection";
import useCssVariables from "@/components/design-tokens/useCssVariables";
import { revealContainerVariants, revealItemVariants } from "@/lib/revealMotion";

const colors = [
    {
        name: "Background",
        variable: "background",
        utility: "bg-background",
        usage: "The page behind everything.",
        swatchClassName: "bg-background",
    },
    {
        name: "Card",
        variable: "card",
        utility: "bg-card",
        usage: "Raised surfaces and popups.",
        swatchClassName: "bg-card",
    },
    {
        name: "Foreground",
        variable: "foreground",
        utility: "text-foreground",
        usage: "Text, icons and solid fills.",
        swatchClassName: "bg-foreground",
    },
    {
        name: "Muted foreground",
        variable: "muted-foreground",
        utility: "text-muted-foreground",
        usage: "Secondary text and placeholders.",
        swatchClassName: "bg-muted-foreground",
    },
    {
        name: "Wash",
        variable: "wash",
        utility: "bg-accent · bg-secondary",
        usage: "Hover, selected and filled surfaces.",
        swatchClassName: "bg-accent",
    },
    {
        name: "Input",
        variable: "input",
        utility: "ring-input",
        usage: "Edges of fields, cards and buttons.",
        swatchClassName: "bg-input",
    },
    {
        name: "Border",
        variable: "border",
        utility: "ring-border",
        usage: "Dividers and quiet edges.",
        swatchClassName: "bg-border",
    },
    {
        name: "Destructive",
        variable: "destructive",
        utility: "text-destructive",
        usage: "Errors and irreversible actions.",
        swatchClassName: "bg-destructive",
    },
] as const;

const colorVariables = [...colors.map((color) => color.variable), "radius"];

const surfaces = [
    {
        name: "Raised",
        classes: "bg-card ring-1 ring-input shadow-skeuomorphic",
        usage: "Cards, the playground, the install block and outline buttons.",
        className: "bg-card shadow-skeuomorphic ring-1 ring-input ring-inset",
    },
    {
        name: "Flat",
        classes: "bg-card ring-1 ring-border",
        usage: "Tables, list rows and anything inside a raised surface.",
        className: "bg-card ring-1 ring-border ring-inset",
    },
    {
        name: "Floating",
        classes: "bg-popover ring-1 ring-border shadow-lg",
        usage: "Menus, popovers, tooltips and toasts.",
        className: "bg-popover shadow-lg ring-1 ring-border ring-inset",
    },
] as const;

const radii = [
    { name: "md", factor: 0.8, usage: "List items, small badges", className: "rounded-md" },
    { name: "lg", factor: 1, usage: "Buttons, fields", className: "rounded-lg" },
    { name: "xl", factor: 1.4, usage: "Cards, tiles", className: "rounded-xl" },
    { name: "3xl", factor: 2.2, usage: "Docs panels", className: "rounded-3xl" },
    { name: "full", factor: null, usage: "Pills, avatars, dots", className: "rounded-full" },
] as const;

const typeScale = [
    {
        name: "Display",
        spec: "40px · 400 · −3% tracking",
        className: "text-[40px] leading-[1.08] tracking-[-0.03em] text-foreground",
        sample: "Design tokens",
    },
    {
        name: "Title",
        spec: "16px · 500",
        className: "text-base font-medium text-foreground",
        sample: "Invite people",
    },
    {
        name: "Body",
        spec: "15px · 400",
        className: "text-[15px] font-normal",
        sample: "They get an email with a link to join.",
    },
    {
        name: "Label",
        spec: "14px · 500",
        className: "text-sm font-medium text-foreground",
        sample: "Send invite",
    },
    {
        name: "Caption",
        spec: "12px · 400",
        className: "text-xs font-normal",
        sample: "Updated 2 days ago",
    },
    {
        name: "Code",
        spec: "13px · Obel Mono",
        className: "font-mono text-[13px] text-foreground",
        sample: "bunx shadcn@latest add @gantry/card",
    },
] as const;

const shadows = [
    { name: "xs", usage: "Fields", className: "shadow-xs" },
    { name: "skeuomorphic", usage: "Raised surfaces, buttons", className: "shadow-skeuomorphic" },
    { name: "lg", usage: "Floating surfaces", className: "shadow-lg" },
] as const;

const spacing = [1, 1.5, 2, 3, 4, 6, 8] as const;

const motionTokens = [
    {
        name: "Feedback",
        detail: "100ms · linear",
        usage: "Hover, focus and ring changes.",
        transition: { duration: 0.1, ease: "linear" },
    },
    {
        name: "Enter",
        detail: "150ms · ease-out",
        usage: "Popups opening.",
        transition: { duration: 0.15, ease: "easeOut" },
    },
    {
        name: "Value",
        detail: "spring · bounce 0.25 · 350ms",
        usage: "A value moving to its new state.",
        transition: { type: "spring", bounce: 0.25, duration: 0.35 },
    },
    {
        name: "Panel",
        detail: "spring · bounce 0 · 350ms",
        usage: "Heights opening and closing.",
        transition: { type: "spring", bounce: 0, duration: 0.35 },
    },
    {
        name: "Reveal",
        detail: "500ms · cubic-bezier(0.22, 1, 0.36, 1)",
        usage: "Page content arriving.",
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
] as const;

export const Route = createFileRoute("/_docs/design-tokens")({ component: DesignTokensPage });

function DesignTokensPage() {
    const values = useCssVariables(colorVariables);
    const baseRadius = Number.parseFloat(values.radius ?? "") * 16;

    return (
        <motion.article
            variants={revealContainerVariants}
            initial="hidden"
            animate="visible"
            className="pt-4 pb-24 text-[15px] leading-normal text-muted-foreground lg:pt-[6vh]"
        >
            <motion.p variants={revealItemVariants} className="text-sm">
                Foundations
            </motion.p>
            <motion.h1
                variants={revealItemVariants}
                className="mt-3 text-[34px] leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[40px]"
            >
                Design tokens
            </motion.h1>
            <motion.p variants={revealItemVariants} className="mt-4 sm:mt-5">
                The values every component is built from. Colors are read live from the theme, so
                switch to dark mode to see them change.
            </motion.p>

            <TokenSection
                id="color"
                title="Color"
                description="One hue: the foreground, mixed with transparency. There are no brand or status colors except destructive."
            >
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 p-5 sm:grid-cols-4">
                    {colors.map((color) => (
                        <ColorSwatch
                            key={color.variable}
                            name={color.name}
                            utility={color.utility}
                            usage={color.usage}
                            value={values[color.variable]}
                            swatchClassName={color.swatchClassName}
                        />
                    ))}
                </div>
            </TokenSection>

            <TokenSection
                id="surface"
                title="Surface"
                description="Three elevations. A surface picks one and keeps it, so cards, the playground and the install block share one edge."
            >
                <div className="grid gap-4 p-5 sm:grid-cols-3">
                    {surfaces.map((surface) => (
                        <div key={surface.name} className="flex min-w-0 flex-col gap-3">
                            <div className={`h-24 rounded-xl ${surface.className}`} />
                            <div className="flex min-w-0 flex-col gap-0.5">
                                <span className="text-sm font-medium text-foreground">
                                    {surface.name}
                                </span>
                                <span className="text-xs">{surface.usage}</span>
                                <code className="mt-1 font-mono text-xs text-foreground/80">
                                    {surface.classes}
                                </code>
                            </div>
                        </div>
                    ))}
                </div>
            </TokenSection>

            <TokenSection
                id="typography"
                title="Typography"
                description="Inter Tight for everything people read, Obel Mono only for code and commands. Two weights: 400 and 500. Never semibold."
            >
                <div className="divide-y divide-border">
                    {typeScale.map((type) => (
                        <div
                            key={type.name}
                            className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                        >
                            <div className="flex flex-col gap-0.5 sm:w-40 sm:shrink-0">
                                <span className="text-sm font-medium text-foreground">
                                    {type.name}
                                </span>
                                <span className="text-xs">{type.spec}</span>
                            </div>
                            <span className={`min-w-0 truncate ${type.className}`}>
                                {type.sample}
                            </span>
                        </div>
                    ))}
                </div>
            </TokenSection>

            <TokenSection
                id="radius"
                title="Radius"
                description="Every radius scales from one base, --radius. Nested corners step down so inner and outer curves stay parallel."
            >
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 p-5 sm:grid-cols-5">
                    {radii.map((radius) => (
                        <div key={radius.name} className="flex flex-col gap-3">
                            <div
                                className={`size-16 bg-accent ring-1 ring-input ring-inset ${radius.className}`}
                            />
                            <div className="flex flex-col gap-0.5">
                                <code className="font-mono text-xs text-foreground">
                                    {radius.className}
                                </code>
                                <span className="text-xs">
                                    {radius.factor === null || Number.isNaN(baseRadius)
                                        ? "9999px"
                                        : `${Number((baseRadius * radius.factor).toFixed(1))}px`}
                                </span>
                                <span className="text-xs">{radius.usage}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </TokenSection>

            <TokenSection
                id="shadow"
                title="Shadow"
                description="Shadows are quiet. Edges come from inset rings, not borders, and depth from one soft drop."
            >
                <div className="grid grid-cols-3 gap-4 p-5">
                    {shadows.map((shadow) => (
                        <div key={shadow.name} className="flex flex-col gap-3">
                            <div
                                className={`h-20 rounded-xl bg-card ring-1 ring-border ring-inset ${shadow.className}`}
                            />
                            <div className="flex flex-col gap-0.5">
                                <code className="font-mono text-xs text-foreground">
                                    shadow-{shadow.name}
                                </code>
                                <span className="text-xs">{shadow.usage}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </TokenSection>

            <TokenSection
                id="spacing"
                title="Spacing"
                description="Tailwind's 4px grid. These steps cover almost every gap and padding in Gantry."
            >
                <div className="flex flex-col gap-2.5 p-5">
                    {spacing.map((step) => (
                        <div key={step} className="flex items-center gap-4">
                            <code className="w-10 shrink-0 font-mono text-xs text-foreground">
                                {step}
                            </code>
                            <span className="w-10 shrink-0 text-xs">{step * 4}px</span>
                            <span
                                className="h-3 rounded-sm bg-foreground/80"
                                style={{ width: `${step * 4}px` }}
                            />
                        </div>
                    ))}
                </div>
            </TokenSection>

            <TokenSection
                id="motion"
                title="Motion"
                description="State feedback is instant and linear. Changing values spring. Press Play to feel each one."
            >
                <div className="divide-y divide-border">
                    {motionTokens.map((motionToken) => (
                        <MotionSample
                            key={motionToken.name}
                            name={motionToken.name}
                            detail={motionToken.detail}
                            usage={motionToken.usage}
                            transition={motionToken.transition}
                        />
                    ))}
                </div>
            </TokenSection>
        </motion.article>
    );
}
