import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
    FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const notificationSettings = [
    { id: "field-mentions", title: "Mentions", help: "When someone tags you in a comment." },
    { id: "field-digest", title: "Weekly digest", help: "A summary every Monday morning." },
];

const plans = [
    { id: "field-plan-starter", value: "starter", title: "Starter", help: "Up to 5 people." },
    { id: "field-plan-team", value: "team", title: "Team", help: "Up to 50 people and SSO." },
];

const signUpErrors = [
    { message: "Use at least 8 characters." },
    { message: "Add a number or a symbol." },
];

function FieldExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Profile form" className="p-4 sm:p-6">
                    <FieldSet className="w-full max-w-md">
                        <FieldLegend>Profile</FieldLegend>
                        <FieldDescription>This appears on your team page.</FieldDescription>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="field-name">Name</FieldLabel>
                                <Input id="field-name" defaultValue="Olivia Rhye" />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="field-bio">Bio</FieldLabel>
                                <Textarea id="field-bio" placeholder="A line about you" />
                                <FieldDescription>Keep it under 160 characters.</FieldDescription>
                            </Field>
                            <Button className="self-end">Save profile</Button>
                        </FieldGroup>
                    </FieldSet>
                </ShowcaseTile>

                <ShowcaseTile label="Settings list" className="p-4 sm:p-6">
                    <FieldGroup className="max-w-md gap-4">
                        {notificationSettings.map((setting, settingIndex) => (
                            <div key={setting.id} className="grid gap-4">
                                {settingIndex > 0 && <FieldSeparator />}
                                <Field orientation="horizontal">
                                    <FieldContent>
                                        <FieldLabel htmlFor={setting.id}>
                                            {setting.title}
                                        </FieldLabel>
                                        <FieldDescription>{setting.help}</FieldDescription>
                                    </FieldContent>
                                    <Switch id={setting.id} defaultChecked={settingIndex === 0} />
                                </Field>
                            </div>
                        ))}
                    </FieldGroup>
                </ShowcaseTile>

                <ShowcaseTile label="Choice cards" className="p-4 sm:p-6">
                    <RadioGroup defaultValue="team" className="w-full max-w-md gap-3">
                        {plans.map((plan) => (
                            <FieldLabel key={plan.id} htmlFor={plan.id}>
                                <Field orientation="horizontal">
                                    <FieldContent>
                                        <FieldTitle>{plan.title}</FieldTitle>
                                        <FieldDescription>{plan.help}</FieldDescription>
                                    </FieldContent>
                                    <RadioGroupItem id={plan.id} value={plan.value} />
                                </Field>
                            </FieldLabel>
                        ))}
                    </RadioGroup>
                </ShowcaseTile>

                <ShowcaseTile label="Sign up with errors" className="p-4 sm:p-6">
                    <FieldGroup className="max-w-sm">
                        <Button variant="outline" className="w-full">
                            Continue with Google
                        </Button>
                        <FieldSeparator>Or</FieldSeparator>
                        <Field data-invalid>
                            <FieldLabel htmlFor="field-new-password">Password</FieldLabel>
                            <Input
                                id="field-new-password"
                                type="password"
                                defaultValue="abc"
                                aria-invalid
                            />
                            <FieldError errors={signUpErrors} />
                        </Field>
                    </FieldGroup>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default FieldExamples;
