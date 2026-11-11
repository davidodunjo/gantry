import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

function LabelExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Company details" className="p-5 sm:p-8">
                    <div className="grid w-full gap-4 sm:grid-cols-2">
                        <div className="grid gap-1.5">
                            <Label htmlFor="company-name">Company name</Label>
                            <Input id="company-name" required defaultValue="Acme Inc." />
                        </div>
                        <div className="grid gap-1.5">
                            <Label htmlFor="company-site">Website</Label>
                            <Input id="company-site" defaultValue="acme.com" />
                        </div>
                        <div className="grid gap-1.5 sm:col-span-2">
                            <Label htmlFor="company-about">About</Label>
                            <Textarea id="company-about" placeholder="A short description" />
                        </div>
                        <div className="flex items-center justify-between gap-3 sm:col-span-2">
                            <div className="flex items-center gap-2.5">
                                <Switch id="company-public" defaultChecked />
                                <Label htmlFor="company-public">Public profile</Label>
                            </div>
                            <Button>Save</Button>
                        </div>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default LabelExamples;
