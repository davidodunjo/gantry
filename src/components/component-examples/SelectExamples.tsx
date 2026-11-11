import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const roles = ["Viewer", "Editor", "Admin"];

function SelectExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Invite by email" className="p-4 sm:p-6">
                    <div className="grid w-full gap-3">
                        <Label htmlFor="invite-email">Invite teammates</Label>
                        <div className="flex flex-wrap gap-2">
                            <Input
                                id="invite-email"
                                placeholder="name@company.com"
                                className="min-w-48 flex-1"
                            />
                            <Select defaultValue="Editor">
                                <SelectTrigger aria-label="Role" className="w-28">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {roles.map((role) => (
                                        <SelectItem key={role} value={role}>
                                            {role}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Button>Send invite</Button>
                        </div>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Settings row" className="p-4 sm:p-6">
                    <div className="flex w-full flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                                Default language
                                <Badge variant="outline">Workspace</Badge>
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Used for emails and new documents.
                            </p>
                        </div>

                        <Select defaultValue="English">
                            <SelectTrigger aria-label="Default language" className="w-40">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent align="end">
                                <SelectItem value="English">English</SelectItem>
                                <SelectItem value="French">French</SelectItem>
                                <SelectItem value="Japanese">Japanese</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default SelectExamples;
