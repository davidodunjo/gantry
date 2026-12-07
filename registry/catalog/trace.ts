import { defineCatalogEntry } from "@registry/catalog/schema";
import { traceStatusNames } from "@registry/styles/trace";
import { z } from "zod";

export const traceCatalogEntry = defineCatalogEntry({
    name: "trace",
    title: "Trace",
    description: "The steps an agent took, each with a status, a duration and openable detail.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "Trace", slot: "trace", element: "ol", children: ["TraceStep"] },
        { name: "TraceStep", slot: "trace-step", element: "li" },
    ],
    props: z.object({
        status: z
            .enum(traceStatusNames)
            .default("done")
            .describe("On TraceStep: waiting, running (spinner), done (check) or failed (red)."),
        title: z.string().describe("On TraceStep: what the step did, in a few words."),
        duration: z.string().optional().describe('On TraceStep: how long it took, such as "1.2s".'),
        defaultOpen: z.boolean().default(false).describe("On TraceStep: start with detail open."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Showing an agent's tool calls and thinking steps beside its answer.",
            "A short build or deploy log where each step has an outcome.",
        ],
        avoidWhen: [
            { when: "Bars on a time axis with nesting", instead: "UI SDK Waterfall" },
            { when: "A numbered how-to for a person", instead: "an ordered list" },
        ],
        rules: [
            "Children of TraceStep are the detail: pass a request, result or log as text. No children means a plain row.",
            "Mark only the current step running; later steps pending.",
            "Detail is monospace and wraps; keep it to what a person would check.",
        ],
    },
    examples: [
        {
            name: "Tool call",
            description: "One finished step with a result.",
            code: '<Trace><TraceStep title="Searched invoices" duration="0.8s">{"query: unpaid\\n3 results"}</TraceStep></Trace>',
        },
    ],
});
