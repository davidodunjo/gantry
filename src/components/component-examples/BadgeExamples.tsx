import { Tag01, XClose } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const deployments = [
    { name: "marketing-site", time: "2 min ago", status: "Live" },
    { name: "billing-api", time: "1 hour ago", status: "Building" },
    { name: "docs", time: "Yesterday", status: "Failed" },
] as const;

const labels = ["Design", "Research", "Q3 launch", "Mobile"];

function BadgeExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Deployment status" className="block p-3 sm:p-5">
                    <ul className="divide-y">
                        {deployments.map((deployment) => (
                            <li
                                key={deployment.name}
                                className="flex items-center justify-between gap-3 py-3"
                            >
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-foreground">
                                        {deployment.name}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {deployment.time}
                                    </p>
                                </div>
                                <Badge
                                    variant={
                                        deployment.status === "Failed" ? "destructive" : "outline"
                                    }
                                >
                                    {deployment.status}
                                </Badge>
                            </li>
                        ))}
                    </ul>
                </ShowcaseTile>

                <ShowcaseTile label="Filters" className="p-4 sm:p-6">
                    <div className="flex w-full flex-wrap items-center gap-2">
                        <Tag01 className="size-4 text-foreground/40" />
                        {labels.map((label) => (
                            <Badge key={label} variant="outline" shape="square">
                                {label}
                                <XClose data-icon="inline-end" />
                            </Badge>
                        ))}
                        <Button variant="link" className="ms-auto text-sm">
                            Clear all
                        </Button>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default BadgeExamples;
