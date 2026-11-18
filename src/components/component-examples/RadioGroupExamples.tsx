import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const billingPlans = [
    { value: "basic", title: "Basic", price: "$10", description: "Up to 10 users." },
    { value: "business", title: "Business", price: "$20", description: "Up to 20 users." },
    { value: "enterprise", title: "Enterprise", price: "$40", description: "Unlimited users." },
];

const shippingOptions = [
    { value: "standard", title: "Standard", time: "4 to 7 days", cost: "Free" },
    { value: "express", title: "Express", time: "2 days", cost: "$12" },
];

function RadioGroupExamples() {
    const [selectedPlan, setSelectedPlan] = useState("business");

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Choose a plan" className="p-4 sm:p-6">
                    <RadioGroup
                        aria-label="Plan"
                        value={selectedPlan}
                        onValueChange={setSelectedPlan}
                        className="gap-2"
                    >
                        {billingPlans.map((billingPlan) => (
                            <label
                                key={billingPlan.value}
                                className="flex cursor-pointer items-center gap-3 rounded-xl p-4 ring-1 ring-border transition-[box-shadow,background-color] duration-feedback ease-feedback ring-inset has-data-checked:bg-accent has-data-checked:ring-2 has-data-checked:ring-primary"
                            >
                                <RadioGroupItem value={billingPlan.value} />
                                <span className="min-w-0 flex-1">
                                    <span className="block text-sm font-medium text-foreground">
                                        {billingPlan.title}
                                    </span>
                                    <span className="block text-sm text-muted-foreground">
                                        {billingPlan.description}
                                    </span>
                                </span>
                                <span className="text-sm font-medium text-foreground tabular-nums">
                                    {billingPlan.price}
                                </span>
                            </label>
                        ))}
                    </RadioGroup>
                </ShowcaseTile>

                <ShowcaseTile label="Shipping method" className="p-4 sm:p-6">
                    <RadioGroup aria-label="Shipping" defaultValue="standard">
                        {shippingOptions.map((shippingOption) => (
                            <div
                                key={shippingOption.value}
                                className="flex items-center justify-between gap-3"
                            >
                                <div className="flex items-center gap-2.5">
                                    <RadioGroupItem
                                        id={shippingOption.value}
                                        value={shippingOption.value}
                                    />
                                    <Label htmlFor={shippingOption.value}>
                                        {shippingOption.title}
                                        <span className="ms-1 font-normal text-muted-foreground">
                                            {shippingOption.time}
                                        </span>
                                    </Label>
                                </div>
                                <span className="text-sm text-foreground/80">
                                    {shippingOption.cost}
                                </span>
                            </div>
                        ))}
                    </RadioGroup>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default RadioGroupExamples;
