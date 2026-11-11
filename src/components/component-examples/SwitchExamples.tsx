import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const settings = [
    { id: "product", title: "Product updates", description: "New features and improvements." },
    { id: "security", title: "Security alerts", description: "Sign-ins from new devices." },
    { id: "digest", title: "Weekly digest", description: "A summary every Monday." },
];

function SwitchExamples() {
    const [isMaintenanceOn, setIsMaintenanceOn] = useState(false);

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Notification settings" className="block p-3 sm:p-5">
                    <ul className="divide-y">
                        {settings.map((setting) => (
                            <li
                                key={setting.id}
                                className="flex items-center justify-between gap-4 py-3"
                            >
                                <div>
                                    <Label htmlFor={setting.id}>{setting.title}</Label>
                                    <p className="text-sm text-muted-foreground">
                                        {setting.description}
                                    </p>
                                </div>
                                <Switch id={setting.id} defaultChecked={setting.id !== "digest"} />
                            </li>
                        ))}
                    </ul>
                </ShowcaseTile>

                <ShowcaseTile label="Feature flag" className="p-4 sm:p-6">
                    <div className="flex w-full items-center justify-between gap-4">
                        <div>
                            <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                                Maintenance mode
                                <Badge variant={isMaintenanceOn ? "destructive" : "outline"}>
                                    {isMaintenanceOn ? "On" : "Off"}
                                </Badge>
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Hides the site from visitors.
                            </p>
                        </div>
                        <Switch
                            size="md"
                            aria-label="Maintenance mode"
                            checked={isMaintenanceOn}
                            onCheckedChange={setIsMaintenanceOn}
                        />
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default SwitchExamples;
