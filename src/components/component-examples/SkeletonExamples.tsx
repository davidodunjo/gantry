import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { sampleTeam } from "@/configs/sampleTeam";

const memberPlaceholders = ["first", "second", "third"];

function SkeletonExamples() {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <ShowcaseSection title="In context" caption="Toggle to swap in the real content.">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Member list" className="block p-3 sm:p-5">
                    <div className="mb-3 flex justify-end">
                        <Button
                            variant="outline"
                            size="xs"
                            onClick={() => setIsLoading((loading) => !loading)}
                        >
                            {isLoading ? "Finish loading" : "Load again"}
                        </Button>
                    </div>

                    <ul className="divide-y">
                        {isLoading
                            ? memberPlaceholders.map((memberPlaceholder) => (
                                  <li
                                      key={memberPlaceholder}
                                      className="flex items-center gap-3 py-3"
                                  >
                                      <Skeleton className="size-10 rounded-full" />
                                      <div className="grid flex-1 gap-2">
                                          <Skeleton className="h-3.5 w-32 max-w-full" />
                                          <Skeleton className="h-3.5 w-44 max-w-full" />
                                      </div>
                                  </li>
                              ))
                            : sampleTeam.slice(0, 3).map((member) => (
                                  <li key={member.name} className="flex items-center gap-3 py-3">
                                      <Avatar size="lg">
                                          <AvatarFallback>{member.initials}</AvatarFallback>
                                      </Avatar>
                                      <div className="min-w-0 flex-1">
                                          <p className="truncate text-sm font-medium text-foreground">
                                              {member.name}
                                          </p>
                                          <p className="truncate text-sm text-muted-foreground">
                                              {member.email}
                                          </p>
                                      </div>
                                      <Badge variant="outline">{member.status}</Badge>
                                  </li>
                              ))}
                    </ul>
                </ShowcaseTile>

                <ShowcaseTile label="Article card" className="p-4 sm:p-6">
                    <div className="w-full max-w-sm">
                        <Skeleton className="h-36 w-full rounded-xl" />
                        <Skeleton className="mt-4 h-5 w-3/4" />
                        <Skeleton className="mt-3 h-3.5 w-full" />
                        <Skeleton className="mt-2 h-3.5 w-5/6" />
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default SkeletonExamples;
