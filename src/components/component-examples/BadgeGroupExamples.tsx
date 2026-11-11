import { ArrowRight } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { BadgeGroup, BadgeGroupAddon } from "@/components/ui/badge-group";
import { Button } from "@/components/ui/button";

function BadgeGroupExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Hero announcement" className="p-6 sm:p-10">
                    <div className="flex flex-col items-center gap-4 text-center">
                        <BadgeGroup size="md" render={<a href="#changelog" />}>
                            <BadgeGroupAddon>New feature</BadgeGroupAddon>
                            Shared workspaces
                            <ArrowRight className="ms-1.5 size-4" />
                        </BadgeGroup>
                        <p className="max-w-sm text-3xl leading-tight tracking-[-0.02em] text-foreground">
                            Bring the whole team into one workspace
                        </p>
                        <div className="flex gap-3">
                            <Button variant="outline">Learn more</Button>
                            <Button>Get started</Button>
                        </div>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Billing alert" className="p-4 sm:p-6">
                    <BadgeGroup variant="destructive" render={<a href="#billing" />}>
                        <BadgeGroupAddon>Action needed</BadgeGroupAddon>
                        Your card expires soon
                    </BadgeGroup>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default BadgeGroupExamples;
