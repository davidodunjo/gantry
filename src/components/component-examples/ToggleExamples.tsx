import { Bold01, Italic01, Star01, Underline01 } from "@untitledui/icons";
import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Textarea } from "@/components/ui/textarea";
import { Toggle } from "@/components/ui/toggle";

function ToggleExamples() {
    const [isBold, setIsBold] = useState(true);
    const [isItalic, setIsItalic] = useState(false);
    const [isUnderlined, setIsUnderlined] = useState(false);
    const [isStarred, setIsStarred] = useState(true);

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Editor toolbar" className="p-4 sm:p-6">
                    <div className="w-full">
                        <div className="mb-2 flex gap-1">
                            <Toggle
                                size="icon"
                                aria-label="Bold"
                                pressed={isBold}
                                onPressedChange={setIsBold}
                            >
                                <Bold01 className="size-4" />
                            </Toggle>
                            <Toggle
                                size="icon"
                                aria-label="Italic"
                                pressed={isItalic}
                                onPressedChange={setIsItalic}
                            >
                                <Italic01 className="size-4" />
                            </Toggle>
                            <Toggle
                                size="icon"
                                aria-label="Underline"
                                pressed={isUnderlined}
                                onPressedChange={setIsUnderlined}
                            >
                                <Underline01 className="size-4" />
                            </Toggle>
                        </div>
                        <Textarea
                            aria-label="Document"
                            defaultValue="Shipping notes for the Q3 launch."
                            style={{
                                fontWeight: isBold ? 600 : 400,
                                fontStyle: isItalic ? "italic" : "normal",
                                textDecoration: isUnderlined ? "underline" : "none",
                            }}
                        />
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Favourite" className="p-4 sm:p-6">
                    <div className="flex w-full items-center justify-between gap-3">
                        <p className="text-sm font-medium text-foreground">
                            Marketing site redesign
                        </p>
                        <Toggle
                            variant="outline"
                            aria-label="Favourite"
                            pressed={isStarred}
                            onPressedChange={setIsStarred}
                        >
                            <Star01 data-icon="inline-start" className="size-4" />
                            {isStarred ? "Starred" : "Star"}
                        </Toggle>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default ToggleExamples;
