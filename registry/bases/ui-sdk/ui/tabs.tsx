import {
    type TabsSize,
    type TabsVariant,
    tabClassName,
    tabsClassName,
    tabsListClassName,
    tabsPanelClassName,
} from "@registry/styles/tabs";
import {
    Tabs as TabsPrimitive,
    TabsList as TabsListPrimitive,
    TabsPanel,
    TabsTab,
} from "@ui-sdk/react/tabs";
import { type ComponentProps, createContext, useContext } from "react";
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
}: Styled<ComponentProps<typeof TabsPrimitive>>) {
    return (
        <TabsPrimitive
            orientation={orientation}
            activation="manual"
            className={cn(tabsClassName, className)}
            {...props}
        />
    );
}

type TabsListProps = Styled<ComponentProps<typeof TabsListPrimitive>> & {
    variant?: TabsVariant;
    size?: TabsSize;
};

function TabsList({ className, variant = "default", size = "default", ...props }: TabsListProps) {
    return (
        <TabsContext.Provider value={{ variant, size }}>
            <TabsListPrimitive
                data-variant={variant}
                data-size={size}
                className={cn(tabsListClassName(variant), className)}
                {...props}
            />
        </TabsContext.Provider>
    );
}

function TabsTrigger({ className, ...props }: Styled<ComponentProps<typeof TabsTab>>) {
    const { variant, size } = useContext(TabsContext);

    return <TabsTab className={cn(tabClassName(variant, size), className)} {...props} />;
}

function TabsContent({ className, ...props }: Styled<ComponentProps<typeof TabsPanel>>) {
    return <TabsPanel className={cn(tabsPanelClassName, className)} {...props} />;
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
