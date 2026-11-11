import { Eye, EyeOff, Lock01 } from "@untitledui/icons";
import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function InputExamples() {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Sign in" className="p-5 sm:p-8">
                    <div className="grid w-full max-w-sm gap-4">
                        <div className="grid gap-1.5">
                            <Label htmlFor="signin-email">Email</Label>
                            <Input id="signin-email" type="email" placeholder="you@company.com" />
                        </div>
                        <div className="grid gap-1.5">
                            <Label htmlFor="signin-password">Password</Label>
                            <div className="relative">
                                <Lock01 className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-foreground/40" />
                                <Input
                                    id="signin-password"
                                    type={isPasswordVisible ? "text" : "password"}
                                    defaultValue="correct-horse"
                                    className="ps-9 pe-10"
                                />
                                <Button
                                    variant="ghost"
                                    size="icon-xs"
                                    aria-label={
                                        isPasswordVisible ? "Hide password" : "Show password"
                                    }
                                    className="absolute end-0.5 top-0.5"
                                    onClick={() => setIsPasswordVisible((isVisible) => !isVisible)}
                                >
                                    {isPasswordVisible ? <EyeOff /> : <Eye />}
                                </Button>
                            </div>
                        </div>
                        <Button className="w-full">Sign in</Button>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Newsletter" className="p-4 sm:p-6">
                    <div className="flex w-full flex-wrap gap-2">
                        <Input
                            type="email"
                            placeholder="Enter your email"
                            aria-label="Email"
                            className="min-w-48 flex-1"
                        />
                        <Button>Subscribe</Button>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default InputExamples;
