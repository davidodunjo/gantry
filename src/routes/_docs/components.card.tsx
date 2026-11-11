import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import CardExamples from "@/components/component-examples/CardExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const sizeOptions = ["default", "md"] as const;
const footerOptions = ["yes", "no"] as const;

const headerCode =
    "<CardHeader><CardTitle>Invite people</CardTitle><CardDescription>They get an email with a link to join.</CardDescription></CardHeader>";

const contentCode =
    '<CardContent><div className="grid gap-1.5"><Label htmlFor="invite">Email</Label><Input id="invite" placeholder="olivia@example.com" /></div></CardContent>';

const footerCode =
    '<CardFooter><Button variant="outline">Cancel</Button><Button>Send invite</Button></CardFooter>';

export const Route = createFileRoute("/_docs/components/card")({ component: CardPage });

function CardPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [footer, setFooter] = useState<(typeof footerOptions)[number]>("yes");
    const sizeProp = size === "default" ? "" : ` size="${size}"`;

    return (
        <ComponentPage
            examples={<CardExamples />}
            name="Card"
            description="Groups related content and actions on a surface."
        >
            <ComponentPlayground
                tall
                code={`<Card${sizeProp} className="w-sm max-w-full">${headerCode}${contentCode}${footer === "yes" ? footerCode : ""}</Card>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Footer"
                            options={footerOptions}
                            value={footer}
                            onChange={setFooter}
                        />
                    </>
                }
            >
                <Card size={size} className="w-sm max-w-full">
                    <CardHeader>
                        <CardTitle>Invite people</CardTitle>
                        <CardDescription>They get an email with a link to join.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-1.5">
                            <Label htmlFor="invite">Email</Label>
                            <Input id="invite" placeholder="olivia@example.com" />
                        </div>
                    </CardContent>
                    {footer === "yes" && (
                        <CardFooter>
                            <Button variant="outline">Cancel</Button>
                            <Button>Send invite</Button>
                        </CardFooter>
                    )}
                </Card>
            </ComponentPlayground>
        </ComponentPage>
    );
}
