import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Toggle } from "@/components/ui/toggle";

const showcaseMonth = new Date(2026, 5, 1);
const bookingSlots = ["09:00", "10:30", "13:00", "15:30"];

function CalendarExamples() {
    const [bookingDate, setBookingDate] = useState<Date | undefined>(new Date(2026, 5, 16));
    const [bookingSlot, setBookingSlot] = useState("10:30");
    const bookingLabel = bookingDate
        ? bookingDate.toLocaleDateString("en-US", { month: "long", day: "numeric" })
        : "Pick a date";

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Book a call" className="p-3 sm:p-6">
                    <Card className="w-full max-w-md">
                        <CardHeader>
                            <CardTitle>Book a call</CardTitle>
                            <CardDescription>30 minutes with the sales team.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid justify-items-center gap-4">
                            <Calendar
                                mode="single"
                                defaultMonth={showcaseMonth}
                                selected={bookingDate}
                                onSelect={setBookingDate}
                                disabled={{ dayOfWeek: [0, 6] }}
                            />
                            <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
                                {bookingSlots.map((slot) => (
                                    <Toggle
                                        key={slot}
                                        variant="outline"
                                        pressed={bookingSlot === slot}
                                        onPressedChange={() => setBookingSlot(slot)}
                                    >
                                        {slot}
                                    </Toggle>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter className="justify-between">
                            <p className="text-sm text-foreground/80">
                                {bookingLabel} at {bookingSlot}
                            </p>
                            <Button disabled={!bookingDate}>Confirm</Button>
                        </CardFooter>
                    </Card>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default CalendarExamples;
