import { ArrowUp, Check, Users01, Zap } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";

const metrics = [
    { title: "Active members", value: "2,420", change: "40%" },
    { title: "New signups", value: "316", change: "12%" },
] as const;

const planFeatures = ["Unlimited projects", "Priority support", "Advanced analytics"];

function CardExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={2}>
                {metrics.map((metric) => (
                    <ShowcaseTile key={metric.title} label="Metric">
                        <Card className="w-full">
                            <CardHeader>
                                <CardDescription>{metric.title}</CardDescription>
                                <CardAction>
                                    <Users01 className="size-5 text-foreground/40" />
                                </CardAction>
                            </CardHeader>
                            <CardContent className="flex items-end justify-between gap-2">
                                <p className="text-3xl tracking-[-0.02em] text-foreground">
                                    {metric.value}
                                </p>
                                <Badge variant="outline">
                                    <ArrowUp data-icon="inline-start" />
                                    {metric.change}
                                </Badge>
                            </CardContent>
                        </Card>
                    </ShowcaseTile>
                ))}

                <ShowcaseTile label="Pricing plan">
                    <Card size="md" className="w-full max-w-sm">
                        <CardHeader>
                            <CardTitle>Business</CardTitle>
                            <CardDescription>For growing teams.</CardDescription>
                            <CardAction>
                                <Badge variant="outline">Popular</Badge>
                            </CardAction>
                        </CardHeader>
                        <CardContent className="grid gap-4">
                            <p className="text-4xl tracking-[-0.02em] text-foreground">
                                $79
                                <span className="text-sm tracking-normal text-muted-foreground">
                                    {" "}
                                    per month
                                </span>
                            </p>
                            <ul className="grid gap-2">
                                {planFeatures.map((planFeature) => (
                                    <li key={planFeature} className="flex items-center gap-2">
                                        <Check className="size-4 text-foreground/55" />
                                        {planFeature}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">Upgrade</Button>
                        </CardFooter>
                    </Card>
                </ShowcaseTile>

                <ShowcaseTile label="Usage">
                    <Card size="md" className="w-full max-w-sm">
                        <CardHeader>
                            <CardTitle>Monthly usage</CardTitle>
                            <CardDescription>Resets on July 1.</CardDescription>
                            <CardAction>
                                <Zap className="size-5 text-foreground/40" />
                            </CardAction>
                        </CardHeader>
                        <CardContent className="grid gap-4">
                            <Progress value={72}>
                                <ProgressLabel>API requests</ProgressLabel>
                                <ProgressValue />
                            </Progress>
                            <Progress value={38}>
                                <ProgressLabel>Storage</ProgressLabel>
                                <ProgressValue />
                            </Progress>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" className="w-full">
                                View billing
                            </Button>
                        </CardFooter>
                    </Card>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default CardExamples;
