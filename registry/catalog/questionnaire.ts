import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const questionnaireCatalogEntry = defineCatalogEntry({
    name: "questionnaire",
    title: "Questionnaire",
    description: "A question an agent asks mid-conversation, answered by picking one or more rows.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Questionnaire",
            slot: "questionnaire",
            element: "form",
            children: ["QuestionnaireHeader", "QuestionnaireOptions", "QuestionnaireFooter"],
        },
        {
            name: "QuestionnaireHeader",
            slot: "questionnaire-header",
            element: "div",
            children: ["QuestionnaireTitle", "QuestionnaireDescription"],
        },
        { name: "QuestionnaireTitle", slot: "questionnaire-title", element: "h3", children: [] },
        {
            name: "QuestionnaireDescription",
            slot: "questionnaire-description",
            element: "p",
            children: [],
        },
        {
            name: "QuestionnaireOptions",
            slot: "questionnaire-options",
            element: "div",
            children: ["QuestionnaireOption"],
        },
        { name: "QuestionnaireOption", slot: "questionnaire-option", element: "button" },
        { name: "QuestionnaireFooter", slot: "questionnaire-footer", element: "div" },
    ],
    props: z.object({
        multiple: z
            .boolean()
            .default(false)
            .describe("Pick several answers (checkboxes) instead of one (radios)."),
        value: z
            .array(z.string())
            .optional()
            .describe("The picked option values, when controlled."),
        defaultValue: z.array(z.string()).default([]).describe("The values picked at first."),
        onValueChange: z.custom<(value: string[]) => void>().optional(),
        onSubmit: z
            .custom<(value: string[]) => void>()
            .optional()
            .describe("Called with the picked values."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "An agent needs a choice before it goes on: which file, which environment, which plan.",
            "A short list (two to six) of answers that each take one line.",
        ],
        avoidWhen: [
            { when: "Many options to search through", instead: "Combobox or Command" },
            { when: "A setting in a form", instead: "Radio Group or Checkbox" },
            { when: "Free-form text", instead: "Textarea" },
        ],
        rules: [
            "Rows number themselves 1 to 9; pressing a number inside the form picks that row.",
            "One answer: arrow keys move and pick. Several: Space toggles.",
            "Give the footer a primary Submit and, if the question can be skipped, a quiet Skip.",
            "Hints are one short muted line; leave them out when the label says enough.",
        ],
    },
    examples: [
        {
            name: "Pick one",
            description: "Choosing an environment.",
            code: '<Questionnaire onSubmit={deploy}><QuestionnaireHeader><QuestionnaireTitle>Where should I deploy?</QuestionnaireTitle></QuestionnaireHeader><QuestionnaireOptions><QuestionnaireOption value="staging" label="Staging" hint="Safe to break" /><QuestionnaireOption value="production" label="Production" /></QuestionnaireOptions><QuestionnaireFooter><Button type="submit">Continue</Button></QuestionnaireFooter></Questionnaire>',
        },
    ],
});
