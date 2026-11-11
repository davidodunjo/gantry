import { Attachment01, Eye, EyeOff, SearchLg, Send01 } from "@untitledui/icons";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import CopyButton from "@/components/CopyButton";
import { Field, FieldLabel } from "@/components/ui/field";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
    InputGroupText,
    InputGroupTextarea,
} from "@/components/ui/input-group";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

function InputGroupExamples() {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Search" className="p-4 sm:p-6">
                    <InputGroup className="max-w-sm">
                        <InputGroupInput placeholder="Search your team" aria-label="Search" />
                        <InputGroupAddon>
                            <SearchLg />
                        </InputGroupAddon>
                        <InputGroupAddon align="inline-end">
                            <KbdGroup>
                                <Kbd>⌘</Kbd>
                                <Kbd>K</Kbd>
                            </KbdGroup>
                        </InputGroupAddon>
                    </InputGroup>
                </ShowcaseTile>

                <ShowcaseTile label="Share link" className="p-4 sm:p-6">
                    <Field className="max-w-sm">
                        <FieldLabel htmlFor="input-group-share">Invite link</FieldLabel>
                        <InputGroup>
                            <InputGroupInput
                                id="input-group-share"
                                readOnly
                                defaultValue="gantry.design/join/4f2a"
                            />
                            <InputGroupAddon>
                                <InputGroupText>https://</InputGroupText>
                            </InputGroupAddon>
                            <InputGroupAddon align="inline-end">
                                <CopyButton
                                    text="https://gantry.design/join/4f2a"
                                    className="size-7 rounded-md"
                                />
                            </InputGroupAddon>
                        </InputGroup>
                    </Field>
                </ShowcaseTile>

                <ShowcaseTile label="Password" className="p-4 sm:p-6">
                    <Field className="max-w-sm">
                        <FieldLabel htmlFor="input-group-password">Password</FieldLabel>
                        <InputGroup>
                            <InputGroupInput
                                id="input-group-password"
                                type={isPasswordVisible ? "text" : "password"}
                                defaultValue="correct-horse"
                            />
                            <InputGroupAddon align="inline-end">
                                <InputGroupButton
                                    size="icon-xs"
                                    aria-label={
                                        isPasswordVisible ? "Hide password" : "Show password"
                                    }
                                    onClick={() => setIsPasswordVisible((isVisible) => !isVisible)}
                                >
                                    <AnimatePresence mode="popLayout" initial={false}>
                                        <motion.span
                                            key={isPasswordVisible ? "hide" : "show"}
                                            initial={{ opacity: 0, scale: 0.7 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.7 }}
                                            transition={{ duration: 0.12 }}
                                        >
                                            {isPasswordVisible ? <EyeOff /> : <Eye />}
                                        </motion.span>
                                    </AnimatePresence>
                                </InputGroupButton>
                            </InputGroupAddon>
                        </InputGroup>
                    </Field>
                </ShowcaseTile>

                <ShowcaseTile label="Price" className="p-4 sm:p-6">
                    <Field className="max-w-48">
                        <FieldLabel htmlFor="input-group-price">Price</FieldLabel>
                        <InputGroup>
                            <InputGroupInput
                                id="input-group-price"
                                inputMode="decimal"
                                defaultValue="49.00"
                            />
                            <InputGroupAddon>
                                <InputGroupText>$</InputGroupText>
                            </InputGroupAddon>
                            <InputGroupAddon align="inline-end">
                                <InputGroupText>USD</InputGroupText>
                            </InputGroupAddon>
                        </InputGroup>
                    </Field>
                </ShowcaseTile>

                <ShowcaseTile label="Comment box" className="p-4 sm:p-6">
                    <InputGroup>
                        <InputGroupTextarea placeholder="Add a comment" aria-label="Comment" />
                        <InputGroupAddon align="block-end">
                            <InputGroupButton size="icon-xs" aria-label="Attach a file">
                                <Attachment01 />
                            </InputGroupButton>
                            <InputGroupButton
                                className="ms-auto"
                                variant="default"
                                aria-label="Send"
                                size="icon-xs"
                            >
                                <Send01 />
                            </InputGroupButton>
                        </InputGroupAddon>
                    </InputGroup>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default InputGroupExamples;
