import { FileSearch02, Plus, SearchLg, UploadCloud02, Users01 } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";

function EmptyExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="First-run workspace" className="p-8 sm:p-12">
                    <Empty>
                        <EmptyHeader>
                            <EmptyMedia variant="icon">
                                <Users01 className="size-5" />
                            </EmptyMedia>
                            <EmptyTitle>Invite your team</EmptyTitle>
                            <EmptyDescription>
                                Work together on projects, files and reviews.
                            </EmptyDescription>
                        </EmptyHeader>
                        <EmptyContent>
                            <Button variant="outline">
                                <UploadCloud02 data-icon="inline-start" />
                                Import from CSV
                            </Button>
                            <Button>
                                <Plus data-icon="inline-start" />
                                Invite members
                            </Button>
                        </EmptyContent>
                    </Empty>
                </ShowcaseTile>

                <ShowcaseTile label="No search results" className="p-8 sm:p-12">
                    <Empty>
                        <EmptyHeader>
                            <EmptyMedia variant="icon">
                                <SearchLg className="size-5" />
                            </EmptyMedia>
                            <EmptyTitle>No projects found</EmptyTitle>
                            <EmptyDescription>
                                “Atlas” did not match anything. Try another name.
                            </EmptyDescription>
                        </EmptyHeader>
                        <EmptyContent>
                            <Button variant="outline">Clear search</Button>
                        </EmptyContent>
                    </Empty>
                </ShowcaseTile>

                <ShowcaseTile label="Missing page" className="p-8 sm:p-12">
                    <Empty>
                        <EmptyHeader>
                            <EmptyMedia variant="icon">
                                <FileSearch02 className="size-5" />
                            </EmptyMedia>
                            <EmptyTitle>Page not found</EmptyTitle>
                            <EmptyDescription>
                                It may have moved. <a href="#home">Go back home</a>.
                            </EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default EmptyExamples;
