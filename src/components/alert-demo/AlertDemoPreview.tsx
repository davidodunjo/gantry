import {
    Alert as BaseAlert,
    AlertAction as BaseAlertAction,
    AlertDescription as BaseAlertDescription,
    AlertTitle as BaseAlertTitle,
} from "@registry/bases/base/ui/alert";
import { CloseButton as BaseCloseButton } from "@registry/bases/base/ui/close-button";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import {
    Alert as UiSdkAlert,
    AlertAction as UiSdkAlertAction,
    AlertDescription as UiSdkAlertDescription,
    AlertTitle as UiSdkAlertTitle,
} from "@registry/bases/ui-sdk/ui/alert";
import { CloseButton as UiSdkCloseButton } from "@registry/bases/ui-sdk/ui/close-button";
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
    const Alert = isBase ? BaseAlert : UiSdkAlert;
    const AlertAction = isBase ? BaseAlertAction : UiSdkAlertAction;
    const AlertDescription = isBase ? BaseAlertDescription : UiSdkAlertDescription;
    const AlertTitle = isBase ? BaseAlertTitle : UiSdkAlertTitle;
    const CloseButton = isBase ? BaseCloseButton : UiSdkCloseButton;
    const { Tooltip, TooltipContent, TooltipTrigger } = isBase ? BaseTooltip : UiSdkTooltip;
    const Icon = variant === "destructive" ? AlertCircle : InfoCircle;

    return (
        <Alert variant={variant} className="w-96 max-w-full">
            <Icon />
            <AlertTitle className={content === "with action" ? "pe-8" : undefined}>
                {variant === "destructive" ? "Payment failed" : "Heads up"}
            </AlertTitle>
            {content !== "title" && (
                <AlertDescription>
                    {variant === "destructive"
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
