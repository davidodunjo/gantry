import * as BaseAvatar from "@registry/bases/base/ui/avatar";
import * as BaseBubble from "@registry/bases/base/ui/bubble";
import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as BaseMessage from "@registry/bases/base/ui/message";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import * as UiSdkAvatar from "@registry/bases/ui-sdk/ui/avatar";
import * as UiSdkBubble from "@registry/bases/ui-sdk/ui/bubble";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkMessage from "@registry/bases/ui-sdk/ui/message";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type { messageRoleNames } from "@registry/styles/message";
import { Copy01, RefreshCcw01, ThumbsUp } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

export const messageDemoMetas = ["name and time", "none"] as const;

type MessageDemoPreviewProps = {
    base: ComponentBase;
    role: (typeof messageRoleNames)[number];
    meta: (typeof messageDemoMetas)[number];
};

const actions = [
    { label: "Copy", Icon: Copy01 },
    { label: "Good answer", Icon: ThumbsUp },
    { label: "Try again", Icon: RefreshCcw01 },
];

function MessageDemoPreview({ base, role, meta }: MessageDemoPreviewProps) {
    const isBase = base === "base";
    const { Bubble } = isBase ? BaseBubble : UiSdkBubble;
    const { Message, MessageActions, MessageAvatar, MessageContent, MessageMeta } = isBase
        ? BaseMessage
        : UiSdkMessage;
    const { Avatar, AvatarFallback } = isBase ? BaseAvatar : UiSdkAvatar;
    const { Tooltip, TooltipContent, TooltipTrigger } = isBase ? BaseTooltip : UiSdkTooltip;
    const Button = isBase ? BaseButton : UiSdkButton;
    const isUser = role === "user";

    return (
        <div className="w-96 max-w-full">
            <Message role={role}>
                <MessageAvatar>
                    <Avatar size="xs">
                        <AvatarFallback>{isUser ? "OR" : "CL"}</AvatarFallback>
                    </Avatar>
                </MessageAvatar>
                <MessageContent>
                    {meta === "name and time" && (
                        <MessageMeta>
                            <span data-name>{isUser ? "Olivia" : "Claude"}</span>
                            <span>9:41</span>
                        </MessageMeta>
                    )}
                    <Bubble variant={isUser ? "primary" : "default"}>
                        {isUser
                            ? "Can you summarise this week's invoices?"
                            : "Three invoices were paid and two are overdue. The largest is 4021 for $1,280."}
                    </Bubble>
                    {!isUser && (
                        <MessageActions>
                            {actions.map(({ label, Icon }) => (
                                <Tooltip key={label}>
                                    <TooltipTrigger
                                        render={
                                            <Button
                                                variant="ghost"
                                                size="icon-xs"
                                                aria-label={label}
                                            />
                                        }
                                    >
                                        <Icon />
                                    </TooltipTrigger>
                                    <TooltipContent>{label}</TooltipContent>
                                </Tooltip>
                            ))}
                        </MessageActions>
                    )}
                </MessageContent>
            </Message>
        </div>
    );
}

export default MessageDemoPreview;
