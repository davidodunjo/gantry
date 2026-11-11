import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle, InfoCircle, XClose } from "@untitledui/icons";
import { useState } from "react";
import AlertExamples from "@/components/component-examples/AlertExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

const variantOptions = ["default", "destructive"] as const;
const iconOptions = ["yes", "no"] as const;
const dismissOptions = ["yes", "no"] as const;

export const Route = createFileRoute("/_docs/components/alert")({ component: AlertPage });

function AlertPage() {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("default");
    const [icon, setIcon] = useState<(typeof iconOptions)[number]>("yes");
    const [dismiss, setDismiss] = useState<(typeof dismissOptions)[number]>("yes");
    const isDestructive = variant === "destructive";
    const Icon = isDestructive ? AlertCircle : InfoCircle;
    const title = isDestructive ? "Your last payment failed" : "A new feature is here";
    const description = isDestructive
        ? "Update your card to keep access."
        : "Shared workspaces are now on every plan.";
    const variantProp = isDestructive ? ' variant="destructive"' : "";
    const iconCode = icon === "yes" ? `<${isDestructive ? "AlertCircle" : "InfoCircle"} />` : "";
    const dismissCode =
        dismiss === "yes"
            ? '<AlertAction><Button variant="ghost" size="icon-xs" aria-label="Dismiss"><XClose /></Button></AlertAction>'
            : "";

    return (
        <ComponentPage
            name="Alert"
            description="Calls out a message that needs attention."
            examples={<AlertExamples />}
        >
            <ComponentPlayground
                code={`<Alert${variantProp} className="w-96 max-w-full">${iconCode}<AlertTitle>${title}</AlertTitle><AlertDescription>${description}</AlertDescription>${dismissCode}</Alert>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Variant"
                            options={variantOptions}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Icon"
                            options={iconOptions}
                            value={icon}
                            onChange={setIcon}
                        />
                        <PlaygroundControl
                            label="Dismiss"
                            options={dismissOptions}
                            value={dismiss}
                            onChange={setDismiss}
                        />
                    </>
                }
            >
                <Alert variant={variant} className="w-96 max-w-full">
                    {icon === "yes" && <Icon />}
                    <AlertTitle>{title}</AlertTitle>
                    <AlertDescription>{description}</AlertDescription>
                    {dismiss === "yes" && (
                        <AlertAction>
                            <Button variant="ghost" size="icon-xs" aria-label="Dismiss">
                                <XClose />
                            </Button>
                        </AlertAction>
                    )}
                </Alert>
            </ComponentPlayground>
        </ComponentPage>
    );
}
