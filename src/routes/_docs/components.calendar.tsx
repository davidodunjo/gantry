import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import CalendarExamples from "@/components/component-examples/CalendarExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Calendar } from "@/components/ui/calendar";

const modeOptions = ["single", "range"] as const;
const captionOptions = ["label", "dropdown"] as const;

export const Route = createFileRoute("/_docs/components/calendar")({ component: CalendarPage });

function CalendarPage() {
    const [mode, setMode] = useState<(typeof modeOptions)[number]>("single");
    const [caption, setCaption] = useState<(typeof captionOptions)[number]>("label");
    const [date, setDate] = useState<Date | undefined>(() => new Date());
    const [range, setRange] = useState<DateRange | undefined>(() => {
        const from = new Date();
        const to = new Date();
        to.setDate(from.getDate() + 4);
        return { from, to };
    });
    const captionProp = caption === "label" ? "" : ' captionLayout="dropdown"';
    const code =
        mode === "single"
            ? `<Calendar mode="single" selected={date} onSelect={setDate}${captionProp} />`
            : `<Calendar mode="range" selected={range} onSelect={setRange}${captionProp} />`;

    return (
        <ComponentPage
            examples={<CalendarExamples />}
            name="Calendar"
            description="Picks a date or a range of dates."
        >
            <ComponentPlayground
                tall
                stageKey={`${mode}-${caption}`}
                code={code}
                controls={
                    <>
                        <PlaygroundControl
                            label="Mode"
                            options={modeOptions}
                            value={mode}
                            onChange={setMode}
                        />
                        <PlaygroundControl
                            label="Caption"
                            options={captionOptions}
                            value={caption}
                            onChange={setCaption}
                        />
                    </>
                }
            >
                {mode === "single" ? (
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        captionLayout={caption}
                    />
                ) : (
                    <Calendar
                        mode="range"
                        selected={range}
                        onSelect={setRange}
                        captionLayout={caption}
                    />
                )}
            </ComponentPlayground>
        </ComponentPage>
    );
}
