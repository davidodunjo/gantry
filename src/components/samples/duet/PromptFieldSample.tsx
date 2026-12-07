import { Button } from "@registry/bases/ui-sdk/ui/button";
import { ArrowUp, Microphone02, Plus, Square } from "@untitledui/icons";
import { useState } from "react";
import SampleSection from "@/components/samples/duet/SampleSection";

// A prompt field for AI apps: a soft pill whose edge and glow rise on focus, send only once
// there is text, and send turning into Stop while the reply runs.
function PromptFieldSample() {
    const [text, setText] = useState("");
    const [isRunning, setIsRunning] = useState(false);
    const hasText = text.trim() !== "";

    function handleSend() {
        setText("");
        setIsRunning(true);
    }

    return (
        <SampleSection
            title="10 · Prompt field"
            bet="Type, then send, then stop. A soft pill whose edge and glow rise on focus. Send appears only once there's text, and becomes Stop while a reply runs."
        >
            <div className="flex w-full max-w-md items-center gap-1 rounded-3xl bg-background p-1.5 shadow-[0_3px_14px_-5px_rgb(0_0_0/0.08)] ring-1 ring-foreground/11 transition-[box-shadow] duration-200 focus-within:shadow-[0_10px_28px_-10px_rgb(0_0_0/0.2)] focus-within:ring-foreground/17 dark:shadow-[0_0_0_1px_rgb(255_255_255/0.05)]">
                <Button variant="ghost" size="icon" className="rounded-full" aria-label="Add">
                    <Plus />
                </Button>
                <input
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    onKeyDown={(event) => event.key === "Enter" && hasText && handleSend()}
                    placeholder="Ask anything"
                    aria-label="Message"
                    className="h-9 min-w-0 flex-1 bg-transparent text-[15px] font-normal text-foreground outline-none placeholder:text-muted-foreground"
                />
                {isRunning ? (
                    <Button
                        size="icon"
                        className="rounded-full"
                        aria-label="Stop"
                        onClick={() => setIsRunning(false)}
                    >
                        <Square className="size-3.5 fill-current" />
                    </Button>
                ) : hasText ? (
                    <Button
                        size="icon"
                        className="rounded-full"
                        aria-label="Send"
                        onClick={handleSend}
                    >
                        <ArrowUp />
                    </Button>
                ) : (
                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full"
                        aria-label="Dictate"
                    >
                        <Microphone02 />
                    </Button>
                )}
            </div>
        </SampleSection>
    );
}

export default PromptFieldSample;
