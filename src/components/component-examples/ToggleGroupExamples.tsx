import { Grid01, List } from "@untitledui/icons";
import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const projects = ["Atlas", "Beacon", "Compass", "Delta"];

function ToggleGroupExamples() {
    const [projectView, setProjectView] = useState(["grid"]);
    const activeView = projectView[0] ?? "grid";

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Switch the layout" className="block p-3 sm:p-5">
                    <div className="mb-3 flex items-center justify-between gap-3">
                        <p className="text-lg font-medium text-foreground">Projects</p>
                        <ToggleGroup
                            aria-label="Project view"
                            value={projectView}
                            onValueChange={(value) => value.length && setProjectView(value)}
                        >
                            <ToggleGroupItem value="grid" aria-label="Grid">
                                <Grid01 className="size-4" />
                            </ToggleGroupItem>
                            <ToggleGroupItem value="list" aria-label="List">
                                <List className="size-4" />
                            </ToggleGroupItem>
                        </ToggleGroup>
                    </div>

                    <ul className={activeView === "grid" ? "grid grid-cols-2 gap-2" : "grid gap-1"}>
                        {projects.map((project) => (
                            <li
                                key={project}
                                className={
                                    activeView === "grid"
                                        ? "rounded-xl bg-background p-5 text-sm text-foreground/80 ring-1 ring-border ring-inset"
                                        : "rounded-lg bg-background px-3 py-2 text-sm text-foreground/80 ring-1 ring-border ring-inset"
                                }
                            >
                                {project}
                            </li>
                        ))}
                    </ul>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default ToggleGroupExamples;
