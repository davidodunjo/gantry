import { Calendar as CalendarIcon, Star01 } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { sampleTeam } from "@/configs/sampleTeam";

const mentionClassName =
    "cursor-pointer rounded font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-feedback ease-feedback hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function HoverCardExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Mention in a comment" className="p-4 sm:p-6">
                    <div className="flex w-full gap-3">
                        <Avatar size="lg">
                            <AvatarFallback>PB</AvatarFallback>
                        </Avatar>
                        <p className="text-sm text-foreground/80">
                            Can{" "}
                            <HoverCard>
                                <HoverCardTrigger href="#olivia" className={mentionClassName}>
                                    @olivia
                                </HoverCardTrigger>
                                <HoverCardContent>
                                    <div className="flex items-center gap-3">
                                        <Avatar size="xl">
                                            <AvatarFallback>OR</AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0">
                                            <p className="truncate font-medium text-foreground">
                                                Olivia Rhye
                                            </p>
                                            <p className="truncate text-muted-foreground">
                                                Product Designer
                                            </p>
                                        </div>
                                    </div>
                                    <p className="mt-3 flex items-center gap-2 text-muted-foreground">
                                        <CalendarIcon className="size-4 text-foreground/40" />
                                        Joined in March 2024
                                    </p>
                                </HoverCardContent>
                            </HoverCard>{" "}
                            review the empty state before we ship it?
                        </p>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Member list" className="block p-3 sm:p-5">
                    <ul className="divide-y">
                        {sampleTeam.slice(0, 3).map((member) => (
                            <li key={member.name} className="flex items-center gap-3 py-3">
                                <Avatar size="lg">
                                    <AvatarFallback>{member.initials}</AvatarFallback>
                                </Avatar>
                                <HoverCard>
                                    <HoverCardTrigger
                                        href={`#${member.handle}`}
                                        className="min-w-0 truncate rounded text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                    >
                                        {member.name}
                                    </HoverCardTrigger>
                                    <HoverCardContent align="start">
                                        <p className="font-medium text-foreground">{member.name}</p>
                                        <p className="text-muted-foreground">{member.email}</p>
                                        <div className="mt-3 flex items-center justify-between gap-2">
                                            <Badge variant="outline">{member.status}</Badge>
                                            <Button variant="outline" size="xs">
                                                Message
                                            </Button>
                                        </div>
                                    </HoverCardContent>
                                </HoverCard>
                                <p className="ms-auto hidden text-sm text-muted-foreground sm:block">
                                    {member.role}
                                </p>
                            </li>
                        ))}
                    </ul>
                </ShowcaseTile>

                <ShowcaseTile label="Repository preview" className="p-4 sm:p-6">
                    <p className="text-sm text-foreground/80">
                        Built on{" "}
                        <HoverCard>
                            <HoverCardTrigger href="#design-tokens" className={mentionClassName}>
                                design-tokens
                            </HoverCardTrigger>
                            <HoverCardContent side="top">
                                <p className="font-medium text-foreground">acme/design-tokens</p>
                                <p className="mt-1 text-muted-foreground">
                                    Colours, spacing and type shared across products.
                                </p>
                                <p className="mt-3 flex items-center gap-1.5 text-muted-foreground">
                                    <Star01 className="size-4 text-foreground/40" />
                                    1,204
                                </p>
                            </HoverCardContent>
                        </HoverCard>
                        .
                    </p>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default HoverCardExamples;
