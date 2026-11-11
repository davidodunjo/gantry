import { ChevronDown, FolderCode, Plus } from "@untitledui/icons";
import { motion } from "motion/react";
import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const repositories = ["web", "billing-api", "design-tokens", "docs"];

function CollapsibleExamples() {
    const [isRepositoryListOpen, setIsRepositoryListOpen] = useState(false);
    const [isAddressOpen, setIsAddressOpen] = useState(false);

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Show more" className="items-start p-4 sm:p-6">
                    <Collapsible
                        open={isRepositoryListOpen}
                        onOpenChange={setIsRepositoryListOpen}
                        className="w-full"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                                <FolderCode className="size-4 text-foreground/40" />
                                {repositories.length} repositories
                            </p>
                            <CollapsibleTrigger
                                render={
                                    <Button
                                        variant="ghost"
                                        size="icon-xs"
                                        aria-label="Toggle repositories"
                                    />
                                }
                            >
                                <motion.span
                                    className="grid"
                                    animate={{ rotate: isRepositoryListOpen ? 180 : 0 }}
                                    transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                                >
                                    <ChevronDown />
                                </motion.span>
                            </CollapsibleTrigger>
                        </div>

                        <p className="mt-2 rounded-lg bg-background px-3 py-2 text-sm text-foreground/80 ring-1 ring-border ring-inset">
                            {repositories[0]}
                        </p>

                        <CollapsibleContent>
                            <ul className="grid gap-2 pt-2">
                                {repositories.slice(1).map((repository) => (
                                    <li
                                        key={repository}
                                        className="rounded-lg bg-background px-3 py-2 text-sm text-foreground/80 ring-1 ring-border ring-inset"
                                    >
                                        {repository}
                                    </li>
                                ))}
                            </ul>
                        </CollapsibleContent>
                    </Collapsible>
                </ShowcaseTile>

                <ShowcaseTile label="Optional form field" className="p-4 sm:p-6">
                    <Collapsible
                        open={isAddressOpen}
                        onOpenChange={setIsAddressOpen}
                        className="w-full max-w-sm"
                    >
                        <div className="grid gap-1.5">
                            <Label htmlFor="billing-email">Billing email</Label>
                            <Input id="billing-email" defaultValue="billing@example.com" />
                        </div>

                        <CollapsibleContent>
                            <div className="grid gap-1.5 pt-4">
                                <Label htmlFor="billing-address">Billing address</Label>
                                <Input id="billing-address" placeholder="Street and number" />
                            </div>
                        </CollapsibleContent>

                        <CollapsibleTrigger
                            render={<Button variant="link" className="mt-3 text-sm" />}
                        >
                            <Plus data-icon="inline-start" />
                            {isAddressOpen ? "Remove address" : "Add an address"}
                        </CollapsibleTrigger>
                    </Collapsible>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default CollapsibleExamples;
