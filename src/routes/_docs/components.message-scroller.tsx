import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageContent } from "@/components/ui/message";
import {
    MessageScroller,
    MessageScrollerButton,
    MessageScrollerContent,
    MessageScrollerItem,
    MessageScrollerProvider,
    MessageScrollerViewport,
} from "@/components/ui/message-scroller";

const startOptions = ["end", "start"] as const;
const buttonOptions = ["show", "hide"] as const;

const messages = [
    { id: "m1", isMine: false, text: "Morning! Did the new pricing page go live?" },
    { id: "m2", isMine: true, text: "Yes, at nine. Traffic looks normal so far." },
    { id: "m3", isMine: false, text: "Great. Any questions from sales yet?" },
    { id: "m4", isMine: true, text: "Two, both about the annual discount." },
    { id: "m5", isMine: false, text: "Let's add a line about it under the toggle." },
    { id: "m6", isMine: true, text: "On it. I'll send a preview before lunch." },
    { id: "m7", isMine: false, text: "Perfect, thanks." },
    { id: "m8", isMine: true, text: "Preview is up. Take a look when you can." },
] as const;

export const Route = createFileRoute("/_docs/components/message-scroller")({
    component: MessageScrollerPage,
});

function MessageScrollerPage() {
    const [start, setStart] = useState<(typeof startOptions)[number]>("end");
    const [button, setButton] = useState<(typeof buttonOptions)[number]>("show");
    const hasButton = button === "show";
    const providerProps = start === "end" ? "" : ' defaultScrollPosition="start"';
    const itemsCode = messages
        .map(
            ({ id, isMine, text }) =>
                `<MessageScrollerItem messageId="${id}"${isMine ? " scrollAnchor" : ""}><Message${isMine ? ' align="end"' : ""}><MessageContent><Bubble variant="${isMine ? "outline" : "secondary"}"><BubbleContent>${text}</BubbleContent></Bubble></MessageContent></Message></MessageScrollerItem>`,
        )
        .join("");

    return (
        <ComponentPage
            name="Message Scroller"
            description="Keeps a chat transcript pinned to its newest message."
        >
            <ComponentPlayground
                code={`<MessageScrollerProvider${providerProps}><MessageScroller className="h-80 w-96 max-w-full rounded-xl bg-card ring-1 ring-border"><MessageScrollerViewport><MessageScrollerContent className="p-4">${itemsCode}</MessageScrollerContent></MessageScrollerViewport>${hasButton ? "<MessageScrollerButton />" : ""}</MessageScroller></MessageScrollerProvider>`}
                tall
                controls={
                    <>
                        <PlaygroundControl
                            label="Start at"
                            options={startOptions}
                            value={start}
                            onChange={setStart}
                        />
                        <PlaygroundControl
                            label="Button"
                            options={buttonOptions}
                            value={button}
                            onChange={setButton}
                        />
                    </>
                }
            >
                <MessageScrollerProvider defaultScrollPosition={start}>
                    <MessageScroller className="h-80 w-96 max-w-full rounded-xl bg-card ring-1 ring-border">
                        <MessageScrollerViewport>
                            <MessageScrollerContent className="p-4">
                                {messages.map(({ id, isMine, text }) => (
                                    <MessageScrollerItem
                                        key={id}
                                        messageId={id}
                                        scrollAnchor={isMine}
                                    >
                                        <Message align={isMine ? "end" : "start"}>
                                            <MessageContent>
                                                <Bubble variant={isMine ? "outline" : "secondary"}>
                                                    <BubbleContent>{text}</BubbleContent>
                                                </Bubble>
                                            </MessageContent>
                                        </Message>
                                    </MessageScrollerItem>
                                ))}
                            </MessageScrollerContent>
                        </MessageScrollerViewport>
                        {hasButton && <MessageScrollerButton />}
                    </MessageScroller>
                </MessageScrollerProvider>
            </ComponentPlayground>
        </ComponentPage>
    );
}
