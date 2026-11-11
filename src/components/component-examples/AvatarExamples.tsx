import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarGroup,
    AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { sampleTeam } from "@/configs/sampleTeam";

function AvatarExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Profile row" className="p-4 sm:p-6">
                    <div className="flex w-full items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                            <Avatar size="lg">
                                <AvatarImage src="/avatar.svg" alt="Olivia Rhye" />
                                <AvatarFallback>OR</AvatarFallback>
                                <AvatarBadge />
                            </Avatar>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-foreground">
                                    Olivia Rhye
                                </p>
                                <p className="truncate text-sm text-muted-foreground">
                                    olivia@example.com
                                </p>
                            </div>
                        </div>
                        <Badge variant="outline">Admin</Badge>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Comment" className="p-4 sm:p-6">
                    <div className="flex w-full gap-3">
                        <Avatar size="lg">
                            <AvatarFallback>PB</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="text-sm">
                                <span className="font-medium text-foreground">Phoenix Baker</span>{" "}
                                <span className="text-muted-foreground">· 2 hours ago</span>
                            </p>
                            <p className="mt-1 text-sm text-foreground/80">
                                Looks great. Can we ship the empty state with this release?
                            </p>
                        </div>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Project members" className="p-4 sm:p-6">
                    <div className="flex w-full items-center justify-between gap-3">
                        <AvatarGroup>
                            {sampleTeam.map((member) => (
                                <Avatar key={member.name} size="lg">
                                    <AvatarFallback>{member.initials}</AvatarFallback>
                                </Avatar>
                            ))}
                        </AvatarGroup>
                        <Button variant="outline" size="xs">
                            Manage
                        </Button>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default AvatarExamples;
