import * as BaseAvatar from "@registry/bases/base/ui/avatar";
import * as BaseBubble from "@registry/bases/base/ui/bubble";
import * as BaseMessage from "@registry/bases/base/ui/message";
import * as UiSdkAvatar from "@registry/bases/ui-sdk/ui/avatar";
import * as UiSdkBubble from "@registry/bases/ui-sdk/ui/bubble";
import * as UiSdkMessage from "@registry/bases/ui-sdk/ui/message";
import type { bubbleVariantNames } from "@registry/styles/bubble";
import type { ComponentBase } from "@/configs/componentBases";

export const bubbleDemoContents = ["text", "typing"] as const;

type BubbleDemoPreviewProps = {
    base: ComponentBase;
    variant: (typeof bubbleVariantNames)[number];
    content: (typeof bubbleDemoContents)[number];
};

function BubbleDemoPreview({ base, variant, content }: BubbleDemoPreviewProps) {
    const isBase = base === "base";
    const { Bubble, BubbleTyping } = isBase ? BaseBubble : UiSdkBubble;
    const { Message, MessageAvatar, MessageContent } = isBase ? BaseMessage : UiSdkMessage;
    const { Avatar, AvatarFallback } = isBase ? BaseAvatar : UiSdkAvatar;
    const role = variant === "primary" ? "user" : "assistant";

    return (
        <div className="w-96 max-w-full">
            <Message role={role}>
                {role === "assistant" && (
                    <MessageAvatar>
                        <Avatar size="xs">
                            <AvatarFallback>CL</AvatarFallback>
                        </Avatar>
                    </MessageAvatar>
                )}
                <MessageContent>
                    <Bubble variant={variant}>
                        {content === "typing" ? (
                            <BubbleTyping />
                        ) : (
                            "I found three unpaid invoices from October. Want me to send reminders?"
                        )}
                    </Bubble>
                </MessageContent>
            </Message>
        </div>
    );
}

export default BubbleDemoPreview;
