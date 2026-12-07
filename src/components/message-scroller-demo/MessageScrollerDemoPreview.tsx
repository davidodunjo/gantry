import * as BaseBubble from "@registry/bases/base/ui/bubble";
import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as BaseMarker from "@registry/bases/base/ui/marker";
import * as BaseMessage from "@registry/bases/base/ui/message";
import * as BaseScroller from "@registry/bases/base/ui/message-scroller";
import * as UiSdkBubble from "@registry/bases/ui-sdk/ui/bubble";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkMarker from "@registry/bases/ui-sdk/ui/marker";
import * as UiSdkMessage from "@registry/bases/ui-sdk/ui/message";
import * as UiSdkScroller from "@registry/bases/ui-sdk/ui/message-scroller";
import { useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const messageScrollerDemoLengths = ["short", "long"] as const;

type MessageScrollerDemoPreviewProps = {
    base: ComponentBase;
    length: (typeof messageScrollerDemoLengths)[number];
};

const lines = [
    "Can you check last week's invoices?",
    "Three were paid and two are overdue.",
    "Which ones are overdue?",
    "4021 for $1,280 and 4033 for $460.",
    "Send both a reminder.",
    "Done. I sent both reminders and logged them.",
];

function buildMessages(count: number) {
    return Array.from({ length: count }, (_, index) => ({
        id: index,
        role: index % 2 === 0 ? ("user" as const) : ("assistant" as const),
        text: lines[index % lines.length],
    }));
}

function MessageScrollerDemoPreview({ base, length }: MessageScrollerDemoPreviewProps) {
    const isBase = base === "base";
    const { Bubble } = isBase ? BaseBubble : UiSdkBubble;
    const { Marker } = isBase ? BaseMarker : UiSdkMarker;
    const { Message, MessageContent } = isBase ? BaseMessage : UiSdkMessage;
    const { MessageScroller } = isBase ? BaseScroller : UiSdkScroller;
    const Button = isBase ? BaseButton : UiSdkButton;
    const [messages, setMessages] = useState(() => buildMessages(length === "long" ? 14 : 4));

    function send() {
        setMessages((current) => [
            ...current,
            { id: current.length, role: "assistant", text: lines[current.length % lines.length] },
        ]);
    }

    return (
        <div className="flex w-96 max-w-full flex-col gap-3">
            <MessageScroller className="h-72 rounded-xl bg-card ring-1 ring-border ring-inset">
                <Marker>Today</Marker>
                {messages.map((message) => (
                    <Message key={message.id} role={message.role}>
                        <MessageContent>
                            <Bubble variant={message.role === "user" ? "primary" : "default"}>
                                {message.text}
                            </Bubble>
                        </MessageContent>
                    </Message>
                ))}
            </MessageScroller>
            <Button variant="outline" size="xs" className="self-end" onClick={send}>
                Add a reply
            </Button>
        </div>
    );
}

export default MessageScrollerDemoPreview;
