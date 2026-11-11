import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { type HTMLMotionProps, motion } from "motion/react";

const indicatorTransition = { type: "spring", bounce: 0.15, duration: 0.4 } as const;

function Tabs({ className, orientation = "horizontal", ...props }: TabsPrimitive.Root.Props) {
    return (
        <TabsPrimitive.Root
            data-slot="tabs"
            data-orientation={orientation}
            orientation={orientation}
            className={cn("group/tabs flex gap-4 data-horizontal:flex-col", className)}
            {...props}
        />
    );
}

const tabsListVariants = cva(
    "group/tabs-list relative isolate inline-flex w-fit items-center text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col group-data-vertical/tabs:items-stretch",
    {
        variants: {
            variant: {
                default: "gap-1 bg-secondary ring-1 ring-border ring-inset",
                line: "group-data-horizontal/tabs:gap-3 group-data-vertical/tabs:gap-2 group-data-horizontal/tabs:before:absolute group-data-horizontal/tabs:before:inset-x-0 group-data-horizontal/tabs:before:bottom-0 group-data-horizontal/tabs:before:h-px group-data-horizontal/tabs:before:bg-border",
            },
            size: {
                default: "",
                md: "",
            },
        },
        compoundVariants: [
            { variant: "default", size: "default", className: "rounded-[10px] p-1" },
            { variant: "default", size: "md", className: "rounded-xl p-1.5" },
        ],
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

const tabsIndicatorVariants = cva("absolute top-0 left-0 -z-10", {
    variants: {
        variant: {
            default:
                "rounded-md bg-card shadow-sm ring-1 ring-border ring-inset group-data-[size=md]/tabs-list:rounded-lg",
            line: "bg-primary",
        },
    },
});

function TabsList({
    className,
    variant = "default",
    size = "default",
    children,
    ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
    return (
        <TabsPrimitive.List
            data-slot="tabs-list"
            data-variant={variant}
            data-size={size}
            className={cn(tabsListVariants({ variant, size }), className)}
            {...props}
        >
            {children}
            <TabsPrimitive.Indicator
                data-slot="tabs-indicator"
                className={tabsIndicatorVariants({ variant })}
                render={({ style: _style, ...indicatorProps }, state) => {
                    const position = state.activeTabPosition;
                    const tabSize = state.activeTabSize;
                    if (!position || !tabSize) {
                        return <span {...indicatorProps} hidden />;
                    }
                    const vertical = state.orientation === "vertical";
                    const animate =
                        variant === "line"
                            ? vertical
                                ? { x: 0, y: position.top, width: 2, height: tabSize.height }
                                : {
                                      x: position.left,
                                      y: position.top + tabSize.height - 2,
                                      width: tabSize.width,
                                      height: 2,
                                  }
                            : {
                                  x: position.left,
                                  y: position.top,
                                  width: tabSize.width,
                                  height: tabSize.height,
                              };
                    return (
                        <motion.span
                            {...(indicatorProps as HTMLMotionProps<"span">)}
                            initial={false}
                            animate={animate}
                            transition={indicatorTransition}
                        />
                    );
                }}
            />
        </TabsPrimitive.List>
    );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
    return (
        <TabsPrimitive.Tab
            data-slot="tabs-trigger"
            className={cn(
                "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-100 ease-linear group-data-vertical/tabs:justify-start hover:text-foreground/80 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-active:text-foreground/80 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-foreground/40 [&_svg]:transition-colors [&_svg]:duration-100 [&_svg]:ease-linear hover:[&_svg]:text-foreground/55 data-active:[&_svg]:text-foreground/55 [&_svg:not([class*='size-'])]:size-4 [&>[data-slot=badge]]:-my-px",
                "group-data-[size=md]/tabs-list:gap-2 group-data-[size=md]/tabs-list:py-2.5 group-data-[size=md]/tabs-list:text-base group-data-[size=md]/tabs-list:[&_svg:not([class*='size-'])]:size-5",
                "group-data-[variant=line]/tabs-list:rounded-none group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:px-1 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:pt-0 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:pb-2.5 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:py-0.5 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:ps-3 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:pe-3",
                className,
            )}
            {...props}
        />
    );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
    return (
        <TabsPrimitive.Panel
            data-slot="tabs-content"
            className={cn(
                "flex-1 rounded-sm text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                className,
            )}
            {...props}
        />
    );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
