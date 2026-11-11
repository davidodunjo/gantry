import { VolumeMax, VolumeMin } from "@untitledui/icons";
import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const currencyFormat = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const;

function SliderExamples() {
    const [priceRange, setPriceRange] = useState([40, 180]);
    const [seatCount, setSeatCount] = useState(12);
    const [volume, setVolume] = useState(65);

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Price filter" className="p-5 pb-10 sm:p-8 sm:pb-12">
                    <div className="w-full">
                        <Label>Price</Label>
                        <Slider
                            value={priceRange}
                            onValueChange={(values) => setPriceRange(values as number[])}
                            max={250}
                            format={currencyFormat}
                            valueLabel="bottom"
                            aria-label="Price range"
                            className="mt-4"
                        />
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Seat calculator" className="p-4 sm:p-6">
                    <div className="w-full">
                        <div className="flex items-baseline justify-between gap-3">
                            <Label>Team seats</Label>
                            <p className="text-foreground">
                                <span className="tabular-nums">${seatCount * 8}</span>
                                <span className="text-sm text-muted-foreground"> / month</span>
                            </p>
                        </div>
                        <Slider
                            value={seatCount}
                            onValueChange={(value) => setSeatCount(value as number)}
                            min={1}
                            max={50}
                            aria-label="Team seats"
                            className="mt-4"
                        />
                        <p className="mt-3 text-sm text-muted-foreground tabular-nums">
                            {seatCount} seats at $8 each
                        </p>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Volume" className="p-4 sm:p-6">
                    <div className="flex w-full max-w-sm items-center gap-3">
                        <VolumeMin className="size-5 shrink-0 text-foreground/40" />
                        <Slider
                            value={volume}
                            onValueChange={(value) => setVolume(value as number)}
                            aria-label="Volume"
                        />
                        <VolumeMax className="size-5 shrink-0 text-foreground/40" />
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default SliderExamples;
