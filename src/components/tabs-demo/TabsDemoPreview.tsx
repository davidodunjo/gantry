import {
    Tabs as BaseTabs,
    TabsContent as BaseTabsContent,
    TabsList as BaseTabsList,
    TabsTrigger as BaseTabsTrigger,
} from "@registry/bases/base/ui/tabs";
import {
    Tabs as UiSdkTabs,
    TabsContent as UiSdkTabsContent,
    TabsList as UiSdkTabsList,
    TabsTrigger as UiSdkTabsTrigger,
} from "@registry/bases/ui-sdk/ui/tabs";
import type { TabsSize, TabsVariant } from "@registry/styles/tabs";
import { Bell01, Settings01, User01 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

export const tabsDemoOrientations = ["horizontal", "vertical"] as const;
export const tabsDemoContents = ["text", "icons"] as const;

type TabsDemoPreviewProps = {
    base: ComponentBase;
    variant: TabsVariant;
    size: TabsSize;
    orientation: (typeof tabsDemoOrientations)[number];
    content: (typeof tabsDemoContents)[number];
};

const tabs = [
    {
        value: "account",
        label: "Account",
        Icon: User01,
        text: "Manage your profile and sign-in details.",
    },
    { value: "alerts", label: "Alerts", Icon: Bell01, text: "Choose what reaches your inbox." },
    {
        value: "settings",
        label: "Settings",
        Icon: Settings01,
        text: "Language, time zone and defaults.",
    },
] as const;

function TabsDemoPreview({ base, variant, size, orientation, content }: TabsDemoPreviewProps) {
    const isBase = base === "base";
    const Tabs = isBase ? BaseTabs : UiSdkTabs;
    const TabsList = isBase ? BaseTabsList : UiSdkTabsList;
    const TabsTrigger = isBase ? BaseTabsTrigger : UiSdkTabsTrigger;
    const TabsContent = isBase ? BaseTabsContent : UiSdkTabsContent;

    return (
        <Tabs defaultValue="account" orientation={orientation} className="w-80 max-w-full">
            <TabsList variant={variant} size={size} aria-label="Settings">
                {tabs.map(({ value, label, Icon }) => (
                    <TabsTrigger key={value} value={value}>
                        {content === "icons" && <Icon />}
                        {label}
                    </TabsTrigger>
                ))}
            </TabsList>
            {tabs.map(({ value, text }) => (
                <TabsContent key={value} value={value} className="p-1 text-muted-foreground">
                    {text}
                </TabsContent>
            ))}
        </Tabs>
    );
}

export default TabsDemoPreview;
