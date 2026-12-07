import * as BaseButton from "@registry/bases/base/ui/button";
import * as BaseCard from "@registry/bases/base/ui/card";
import * as UiSdkButton from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkCard from "@registry/bases/ui-sdk/ui/card";
import type { cardSizeNames } from "@registry/styles/card";
import { DotsVertical } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

export const cardDemoHeaders = ["title", "description", "action"] as const;
export const cardDemoFooters = ["none", "actions"] as const;

const teamMembers = [
    { id: "olivia", name: "Olivia Rhye", role: "Product Designer" },
    { id: "phoenix", name: "Phoenix Baker", role: "Product Manager" },
    { id: "lana", name: "Lana Steiner", role: "Frontend Developer" },
];

type CardDemoPreviewProps = {
    base: ComponentBase;
    size: (typeof cardSizeNames)[number];
    header: (typeof cardDemoHeaders)[number];
    footer: (typeof cardDemoFooters)[number];
};

function CardDemoPreview({ base, size, header, footer }: CardDemoPreviewProps) {
    const isBase = base === "base";
    const { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } =
        isBase ? BaseCard : UiSdkCard;
    const { Button } = isBase ? BaseButton : UiSdkButton;

    return (
        <Card size={size} className="w-96 max-w-full">
            <CardHeader>
                <CardTitle>Team members</CardTitle>
                {header !== "title" && (
                    <CardDescription>Manage who can see and edit this project.</CardDescription>
                )}
                {header === "action" && (
                    <CardAction>
                        <Button variant="ghost" size="icon-xs" aria-label="More options">
                            <DotsVertical />
                        </Button>
                    </CardAction>
                )}
            </CardHeader>

            <CardContent>
                <ul className="flex flex-col gap-3">
                    {teamMembers.map((member) => (
                        <li key={member.id} className="flex items-center justify-between gap-3">
                            <span className="font-medium text-foreground">{member.name}</span>
                            <span className="text-muted-foreground">{member.role}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>

            {footer === "actions" && (
                <CardFooter className="justify-end">
                    <Button variant="outline" size="xs">
                        Cancel
                    </Button>
                    <Button size="xs">Invite member</Button>
                </CardFooter>
            )}
        </Card>
    );
}

export default CardDemoPreview;
