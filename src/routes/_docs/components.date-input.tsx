import { dateInputSizeNames } from "@registry/styles/date-input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import DateInputDemoPreview, {
    dateInputDemoIcons,
} from "@/components/date-input-demo/DateInputDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/date-input")({ component: DateInputPage });

function DateInputPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: dateInputSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
        icon: { options: dateInputDemoIcons, initial: "none", restage: false },
    });

    return (
        <ComponentPage
            name="Date Input"
            description="Types a date one part at a time, in the order the reader's language writes it."
            playground={playground}
        >
            <DateInputDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
