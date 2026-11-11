import { motion } from "motion/react";
import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
    NativeSelect,
    NativeSelectOptGroup,
    NativeSelectOption,
} from "@/components/ui/native-select";

const totalRows = 42;

function NativeSelectExamples() {
    const [rowsPerPage, setRowsPerPage] = useState("10");

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Grouped options" className="p-4 sm:p-6">
                    <Field className="max-w-sm">
                        <FieldLabel htmlFor="native-select-timezone">Timezone</FieldLabel>
                        <NativeSelect
                            id="native-select-timezone"
                            className="w-full"
                            defaultValue="london"
                        >
                            <NativeSelectOptGroup label="Europe">
                                <NativeSelectOption value="london">London</NativeSelectOption>
                                <NativeSelectOption value="paris">Paris</NativeSelectOption>
                            </NativeSelectOptGroup>
                            <NativeSelectOptGroup label="Americas">
                                <NativeSelectOption value="new-york">New York</NativeSelectOption>
                                <NativeSelectOption value="toronto">Toronto</NativeSelectOption>
                            </NativeSelectOptGroup>
                        </NativeSelect>
                        <FieldDescription>
                            Reminders go out at 9am in this timezone.
                        </FieldDescription>
                    </Field>
                </ShowcaseTile>

                <ShowcaseTile label="Rows per page" className="p-4 sm:p-6">
                    <div className="flex w-full flex-wrap items-center justify-between gap-3">
                        <motion.p
                            key={rowsPerPage}
                            className="text-sm text-muted-foreground"
                            initial={{ opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.15 }}
                        >
                            Showing 1 to {rowsPerPage} of {totalRows}
                        </motion.p>
                        <NativeSelect
                            aria-label="Rows per page"
                            value={rowsPerPage}
                            onChange={(event) => setRowsPerPage(event.target.value)}
                        >
                            <NativeSelectOption value="10">10 rows</NativeSelectOption>
                            <NativeSelectOption value="20">20 rows</NativeSelectOption>
                            <NativeSelectOption value="40">40 rows</NativeSelectOption>
                        </NativeSelect>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Billing address" className="p-4 sm:p-6">
                    <FieldGroup className="max-w-sm">
                        <Field>
                            <FieldLabel htmlFor="native-select-country">Country</FieldLabel>
                            <NativeSelect id="native-select-country" className="w-full" size="md">
                                <NativeSelectOption>United Kingdom</NativeSelectOption>
                                <NativeSelectOption>United States</NativeSelectOption>
                                <NativeSelectOption>Canada</NativeSelectOption>
                            </NativeSelect>
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="native-select-state">State</FieldLabel>
                            <NativeSelect
                                id="native-select-state"
                                className="w-full"
                                size="md"
                                disabled
                            >
                                <NativeSelectOption>Not needed in the UK</NativeSelectOption>
                            </NativeSelect>
                        </Field>
                    </FieldGroup>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default NativeSelectExamples;
