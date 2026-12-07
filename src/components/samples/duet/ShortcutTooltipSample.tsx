import { Button } from "@registry/bases/ui-sdk/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@registry/bases/ui-sdk/ui/tooltip";
import { Archive, Edit05, SearchLg } from "@untitledui/icons";
import SampleKeys from "@/components/samples/duet/SampleKeys";
import SampleSection from "@/components/samples/duet/SampleSection";

const actions = [
    { id: "new", label: "New chat", keys: ["Ctrl", "N"], Icon: Edit05 },
    { id: "search", label: "Search", keys: ["Ctrl", "K"], Icon: SearchLg },
    { id: "archive", label: "Archive", keys: [], Icon: Archive },
] as const;

// Every icon-only button names itself in a tooltip above it, with its shortcut as keys.
function ShortcutTooltipSample() {
    return (
        <SampleSection
            title="3 · Shortcut tooltips"
            bet="Hover each button: its name opens above it, with the shortcut as keys when it has one. Never a title attribute."
        >
            <div className="flex gap-1">
                {actions.map(({ id, label, keys, Icon }) => (
                    <Tooltip key={id}>
                        <TooltipTrigger
                            render={<Button variant="ghost" size="icon" aria-label={label} />}
                        >
                            <Icon />
                        </TooltipTrigger>
                        <TooltipContent className="flex-row items-center gap-2">
                            {label}
                            {keys.length > 0 && <SampleKeys keys={keys} isOnDark />}
                        </TooltipContent>
                    </Tooltip>
                ))}
            </div>
        </SampleSection>
    );
}

export default ShortcutTooltipSample;
