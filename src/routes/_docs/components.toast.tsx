import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

const typeOptions = ["default", "success", "error", "loading"] as const;
const actionOptions = ["shown", "hidden"] as const;

const contentByType = {
    default: {
        title: "Message archived",
        description: "It moved to your archive.",
        action: "Undo",
    },
    success: { title: "Changes saved", description: "Your profile is up to date.", action: "View" },
    error: { title: "Upload failed", description: "The file is over 10 MB.", action: "Retry" },
    loading: {
        title: "Uploading report.pdf",
        description: "This takes a moment.",
        action: "Cancel",
    },
} as const;

export const Route = createFileRoute("/_docs/components/toast")({ component: ToastPage });

function ToastPage() {
    const [type, setType] = useState<(typeof typeOptions)[number]>("default");
    const [action, setAction] = useState<(typeof actionOptions)[number]>("shown");
    const content = contentByType[type];
    const hasAction = action === "shown";
    const optionLines = [
        `title: "${content.title}",`,
        `description: "${content.description}",`,
        type === "default" ? "" : `type: "${type}",`,
        hasAction
            ? `actionProps: {\n            children: "${content.action}",\n            onClick: () => toast.close(id),\n        },`
            : "",
    ]
        .filter(Boolean)
        .map((line) => `        ${line}`)
        .join("\n");
    const handlerCode = `function showToast() {\n    const id = toast.add({\n${optionLines}\n    });\n}\n`;

    function showToast() {
        const id = toast.add({
            title: content.title,
            description: content.description,
            type: type === "default" ? undefined : type,
            actionProps: hasAction
                ? { children: content.action, onClick: () => toast.close(id) }
                : undefined,
        });
    }

    return (
        <ComponentPage name="Toast" description="Shows a brief message that stacks and slips away.">
            <ComponentPlayground
                tall
                code={`${handlerCode}<Button variant="outline" onClick={showToast}>Show toast</Button>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Type"
                            options={typeOptions}
                            value={type}
                            onChange={setType}
                        />
                        <PlaygroundControl
                            label="Action"
                            options={actionOptions}
                            value={action}
                            onChange={setAction}
                        />
                    </>
                }
            >
                <Button variant="outline" onClick={showToast}>
                    Show toast
                </Button>
            </ComponentPlayground>
        </ComponentPage>
    );
}
