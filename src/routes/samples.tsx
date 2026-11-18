import { createFileRoute } from "@tanstack/react-router";
import { Send01 } from "@untitledui/icons";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Motion, MotionPresence } from "@/components/ui/motion";
import { SampleBoard } from "@/components/ui/sample-board";
import { playSound } from "@/components/ui/sound";
import type { MotionPresetName } from "@/design/motion";
import type { SoundName } from "@/design/sound";

export const Route = createFileRoute("/samples")({ component: SamplesPage });

function EntranceSample({ preset }: { preset: MotionPresetName }) {
    const [round, setRound] = useState(0);

    return (
        <div className="flex flex-col items-center gap-4">
            <MotionPresence mode="wait">
                <Motion
                    key={round}
                    preset={preset}
                    className="rounded-xl bg-card px-4 py-3 text-sm text-foreground shadow-skeuomorphic ring-1 ring-input ring-inset"
                >
                    The build passed on the first try.
                </Motion>
            </MotionPresence>
            <Button variant="ghost" size="xs" onClick={() => setRound((value) => value + 1)}>
                Replay
            </Button>
        </div>
    );
}

function SoundSample({ sound }: { sound: SoundName }) {
    return (
        <Button variant="outline" onClick={() => playSound(sound)}>
            <Send01 data-icon="inline-start" />
            Play {sound}
        </Button>
    );
}

function SamplesPage() {
    return (
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-12 md:px-8">
            <header className="flex flex-col gap-2">
                <h1 className="text-3xl font-medium text-foreground">Samples</h1>
                <p className="text-base text-muted-foreground">
                    Pick, never describe. Each pick is written to src/design/picks.md.
                </p>
            </header>
            <SampleBoard
                id="message-entrance"
                title="Message entrance"
                question="How should a new message arrive?"
                axis={{
                    term: "Entrance motion",
                    explain: "how an element moves from absent to present",
                }}
                variants={[
                    {
                        id: "enter",
                        label: "A",
                        term: "Rise",
                        explain: "fades in while moving up 6px on a long ease-out",
                        render: <EntranceSample preset="enter" />,
                    },
                    {
                        id: "pop",
                        label: "B",
                        term: "Pop",
                        explain: "scales from 96% with a light spring",
                        render: <EntranceSample preset="pop" />,
                    },
                    {
                        id: "stream",
                        label: "C",
                        term: "Focus pull",
                        explain: "sharpens from a 4px blur, like a lens finding focus",
                        render: <EntranceSample preset="stream" />,
                    },
                ]}
            />
            <SampleBoard
                id="send-sound"
                title="Send sound"
                question="Which sound should confirm a sent message?"
                axis={{
                    term: "Earcon",
                    explain: "a short synthesized tone that confirms an action",
                }}
                variants={[
                    {
                        id: "send",
                        label: "A",
                        term: "Rising blip",
                        explain: "two quick sine tones going up",
                        render: <SoundSample sound="send" />,
                    },
                    {
                        id: "tick",
                        label: "B",
                        term: "Tick",
                        explain: "a 15ms click, almost felt rather than heard",
                        render: <SoundSample sound="tick" />,
                    },
                    {
                        id: "success",
                        label: "C",
                        term: "Chime",
                        explain: "three ascending notes, celebratory",
                        render: <SoundSample sound="success" />,
                    },
                ]}
            />
        </main>
    );
}
