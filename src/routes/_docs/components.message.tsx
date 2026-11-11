import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
    Message,
    MessageAvatar,
    MessageContent,
    MessageFooter,
    MessageGroup,
    MessageHeader,
} from "@/components/ui/message";

const avatarOptions = ["shown", "hidden"] as const;
const footerOptions = ["shown", "hidden"] as const;

export const Route = createFileRoute("/_docs/components/message")({ component: MessagePage });

function MessagePage() {
    const [avatar, setAvatar] = useState<(typeof avatarOptions)[number]>("shown");
    const [footer, setFooter] = useState<(typeof footerOptions)[number]>("shown");
    const avatarCode =
        avatar === "shown" ? '<MessageAvatar><img src="/avatar.svg" alt="" /></MessageAvatar>' : "";
    const footerCode = footer === "shown" ? "<MessageFooter>Read 2:24pm</MessageFooter>" : "";

    return (
        <ComponentPage name="Message" description="Puts a person, their words and a time together.">
            <ComponentPlayground
                tall
                code={`<MessageGroup className="w-96 max-w-full"><Message>${avatarCode}<MessageContent><MessageHeader><strong>Olivia Rhye</strong>2:20pm</MessageHeader><Bubble variant="secondary"><BubbleContent>Are we still on for Friday?</BubbleContent></Bubble></MessageContent></Message><Message align="end"><MessageContent><Bubble variant="outline"><BubbleContent>Yes, see you at ten.</BubbleContent></Bubble>${footerCode}</MessageContent></Message></MessageGroup>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Avatar"
                            options={avatarOptions}
                            value={avatar}
                            onChange={setAvatar}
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
                <MessageGroup className="w-96 max-w-full">
                    <Message>
                        {avatar === "shown" && (
                            <MessageAvatar>
                                <img src="/avatar.svg" alt="" />
                            </MessageAvatar>
                        )}
                        <MessageContent>
                            <MessageHeader>
                                <strong>Olivia Rhye</strong>
                                2:20pm
                            </MessageHeader>
                            <Bubble variant="secondary">
                                <BubbleContent>Are we still on for Friday?</BubbleContent>
                            </Bubble>
                        </MessageContent>
                    </Message>
                    <Message align="end">
                        <MessageContent>
                            <Bubble variant="outline">
                                <BubbleContent>Yes, see you at ten.</BubbleContent>
                            </Bubble>
                            {footer === "shown" && <MessageFooter>Read 2:24pm</MessageFooter>}
                        </MessageContent>
                    </Message>
                </MessageGroup>
            </ComponentPlayground>
        </ComponentPage>
    );
}
