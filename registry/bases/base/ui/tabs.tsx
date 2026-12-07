import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import {
    type TabsSize,
    type TabsVariant,
    tabClassName,
    tabsClassName,
    tabsListClassName,
    tabsPanelClassName,
} from "@registry/styles/tabs";
import { createContext, useContext } from "react";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

const TabsContext = createContext<{ variant: TabsVariant; size: TabsSize }>({
    variant: "default",
    size: "default",
});

// Untitled's tabs select on Enter or Space, so the arrow keys only move focus.
function Tabs({
    className,
    orientation = "horizontal",
    ...props
}: Styled<TabsPrimitive.Root.Props>) {
    return (
        <TabsPrimitive.Root
            data-slot="tabs"
            orientation={orientation}
            className={cn(tabsClassName, className)}
            {...props}
        />
    );
}

type TabsListProps = Styled<TabsPrimitive.List.Props> & {
    variant?: TabsVariant;
    size?: TabsSize;
};

function TabsList({ className, variant = "default", size = "default", ...props }: TabsListProps) {
    return (
        <TabsContext.Provider value={{ variant, size }}>
            <TabsPrimitive.List
                data-slot="tabs-list"
                data-variant={variant}
                data-size={size}
                className={cn(tabsListClassName(variant), className)}
                {...props}
            />
        </TabsContext.Provider>
    );
}

function TabsTrigger({ className, ...props }: Styled<TabsPrimitive.Tab.Props>) {
    const { variant, size } = useContext(TabsContext);

    return (
        <TabsPrimitive.Tab
            data-slot="tabs-trigger"
            className={cn(tabClassName(variant, size), className)}
            {...props}
        />
    );
}

function TabsContent({ className, ...props }: Styled<TabsPrimitive.Panel.Props>) {
    return (
        <TabsPrimitive.Panel
            data-slot="tabs-content"
            className={cn(tabsPanelClassName, className)}
            {...props}
        />
    );
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
