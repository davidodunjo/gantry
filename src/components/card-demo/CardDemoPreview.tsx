import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as BaseCard from "@registry/bases/base/ui/card";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkCard from "@registry/bases/ui-sdk/ui/card";
import { DotsVertical } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";
import type { CardDemo } from "@/hooks/useCardDemo";

const teamMembers = [
    { id: "olivia", name: "Olivia Rhye", role: "Product Designer" },
    { id: "phoenix", name: "Phoenix Baker", role: "Product Manager" },
    { id: "lana", name: "Lana Steiner", role: "Frontend Developer" },
];

type CardDemoPreviewProps = { demo: CardDemo; base: ComponentBase };

function CardDemoPreview({ demo, base }: CardDemoPreviewProps) {
    const { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } =
        base === "base" ? BaseCard : UiSdkCard;
    const Button = base === "base" ? BaseButton : UiSdkButton;

    return (
        <Card size={demo.size} className="w-96 max-w-full">
            <CardHeader>
                <CardTitle>Team members</CardTitle>
                {demo.header !== "title" && (
                    <CardDescription>Manage who can see and edit this project.</CardDescription>
                )}
                {demo.header === "action" && (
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

            {demo.footer === "actions" && (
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
