import * as BaseAlert from "@registry/bases/base/ui/alert";
import * as BaseCloseButton from "@registry/bases/base/ui/close-button";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import * as UiSdkAlert from "@registry/bases/ui-sdk/ui/alert";
import * as UiSdkCloseButton from "@registry/bases/ui-sdk/ui/close-button";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type { alertVariantNames } from "@registry/styles/alert";
import { AlertCircle, InfoCircle } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

export const alertDemoContents = ["title", "title and description", "with action"] as const;

type AlertDemoPreviewProps = {
    base: ComponentBase;
    variant: (typeof alertVariantNames)[number];
    content: (typeof alertDemoContents)[number];
};

function AlertDemoPreview({ base, variant, content }: AlertDemoPreviewProps) {
    const isBase = base === "base";
    const { Alert, AlertAction, AlertDescription, AlertTitle } = isBase ? BaseAlert : UiSdkAlert;
    const { CloseButton } = isBase ? BaseCloseButton : UiSdkCloseButton;
    const { Tooltip, TooltipContent, TooltipTrigger } = isBase ? BaseTooltip : UiSdkTooltip;
    const isDestructive = variant === "destructive";
    const Icon = isDestructive ? AlertCircle : InfoCircle;

    return (
        <Alert variant={variant} className="w-96 max-w-full">
            <Icon />
            <AlertTitle className={content === "with action" ? "pe-8" : undefined}>
                {isDestructive ? "Payment failed" : "Heads up"}
            </AlertTitle>
            {content !== "title" && (
                <AlertDescription>
                    {isDestructive
                        ? "Your card was declined. Update your billing details to keep your plan."
                        : "You can change who sees this project in its settings."}
                </AlertDescription>
            )}
            {content === "with action" && (
                <AlertAction>
                    <Tooltip>
                        <TooltipTrigger render={<CloseButton aria-label="Dismiss" />} />
                        <TooltipContent>Dismiss</TooltipContent>
                    </Tooltip>
                </AlertAction>
            )}
        </Alert>
    );
}

export default AlertDemoPreview;
