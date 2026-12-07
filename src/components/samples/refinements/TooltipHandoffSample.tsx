import { Button } from "@registry/bases/ui-sdk/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@registry/bases/ui-sdk/ui/tooltip";
import { Bold01, Code01, Italic01, Link01, Underline01 } from "@untitledui/icons";
import SampleSection from "@/components/samples/duet/SampleSection";
import SampleStage from "@/components/samples/refinements/SampleStage";

const tools = [
    { label: "Bold", Icon: Bold01 },
    { label: "Italic", Icon: Italic01 },
    { label: "Underline", Icon: Underline01 },
    { label: "Link", Icon: Link01 },
    { label: "Code", Icon: Code01 },
];

// UI SDK already hands an open tooltip straight to the next trigger, so this is the real
// component: the first tooltip waits 300ms, its neighbours open at once.
function TooltipHandoffSample() {
    return (
        <SampleSection
            title="2. Tooltip: warm handoff"
            bet="Once one tooltip is showing, its neighbours open instantly, so scanning a toolbar reads every label without waiting."
        >
            <SampleStage status="Rest on one button, then slide along the row, or Tab through it.">
                <div className="flex gap-0.5 rounded-lg bg-background p-0.5 shadow-xs ring-1 ring-border">
                    {tools.map(({ label, Icon }) => (
                        <Tooltip key={label}>
                            <TooltipTrigger
                                render={<Button variant="ghost" size="icon" aria-label={label} />}
                            >
                                <Icon />
                            </TooltipTrigger>
                            <TooltipContent>{label}</TooltipContent>
                        </Tooltip>
                    ))}
                </div>
            </SampleStage>
        </SampleSection>
    );
}

export default TooltipHandoffSample;
