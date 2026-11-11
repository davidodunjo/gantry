import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import {
    Combobox,
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
    ComboboxValue,
    useComboboxAnchor,
} from "@/components/ui/combobox";
import { Label } from "@/components/ui/label";
import { sampleTeam } from "@/configs/sampleTeam";

const memberNames = sampleTeam.map((member) => member.name);
const skillTags = ["Figma", "React", "TypeScript", "Research", "Copywriting", "Motion"];

function ComboboxExamples() {
    const [chipTags, setChipTags] = useState([skillTags[0], skillTags[1]]);
    const chipsAnchor = useComboboxAnchor();

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Assign a reviewer" className="p-4 sm:p-6">
                    <div className="grid w-full gap-1.5">
                        <Label htmlFor="reviewer">Reviewer</Label>
                        <div className="flex flex-wrap gap-2">
                            <Combobox items={memberNames}>
                                <ComboboxInput
                                    id="reviewer"
                                    placeholder="Search team members"
                                    className="min-w-52 flex-1"
                                />
                                <ComboboxContent>
                                    <ComboboxEmpty>No members found.</ComboboxEmpty>
                                    <ComboboxList>
                                        {(memberName: string) => (
                                            <ComboboxItem key={memberName} value={memberName}>
                                                {memberName}
                                            </ComboboxItem>
                                        )}
                                    </ComboboxList>
                                </ComboboxContent>
                            </Combobox>
                            <Button>Assign</Button>
                        </div>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Multiple tags" className="p-4 sm:p-6">
                    <div className="grid w-full gap-1.5">
                        <Label htmlFor="skill-tags">Skills</Label>
                        <Combobox
                            multiple
                            items={skillTags}
                            value={chipTags}
                            onValueChange={setChipTags}
                        >
                            <ComboboxChips ref={chipsAnchor}>
                                <ComboboxValue>
                                    {(selectedTags: string[]) =>
                                        selectedTags.map((tag) => (
                                            <ComboboxChip key={tag}>{tag}</ComboboxChip>
                                        ))
                                    }
                                </ComboboxValue>
                                <ComboboxChipsInput id="skill-tags" placeholder="Add skill" />
                            </ComboboxChips>
                            <ComboboxContent anchor={chipsAnchor}>
                                <ComboboxEmpty>No skills found.</ComboboxEmpty>
                                <ComboboxList>
                                    {(tag: string) => (
                                        <ComboboxItem key={tag} value={tag}>
                                            {tag}
                                        </ComboboxItem>
                                    )}
                                </ComboboxList>
                            </ComboboxContent>
                        </Combobox>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default ComboboxExamples;
