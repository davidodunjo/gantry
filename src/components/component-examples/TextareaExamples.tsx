import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const bioLimit = 120;

function TextareaExamples() {
    const [bio, setBio] = useState("Product designer based in Lisbon.");

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Bio with a limit" className="p-4 sm:p-6">
                    <div className="grid w-full gap-1.5">
                        <Label htmlFor="profile-bio">Bio</Label>
                        <Textarea
                            id="profile-bio"
                            maxLength={bioLimit}
                            value={bio}
                            onChange={(event) => setBio(event.target.value)}
                        />
                        <p className="text-sm text-muted-foreground tabular-nums">
                            {bioLimit - bio.length} characters left
                        </p>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Comment box" className="p-4 sm:p-6">
                    <div className="flex w-full gap-3">
                        <Avatar size="lg">
                            <AvatarFallback>OR</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                            <Textarea aria-label="Comment" placeholder="Add a comment" />
                            <div className="mt-2 flex justify-end gap-2">
                                <Button variant="ghost" size="xs">
                                    Cancel
                                </Button>
                                <Button size="xs">Comment</Button>
                            </div>
                        </div>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default TextareaExamples;
