import { attachmentRemoveClassName } from "@registry/styles/attachment";
import { XClose } from "@untitledui/icons";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

// The remove action: a ghost icon-xs button with its name in a Tooltip.
function AttachmentRemove({
    className,
    label = "Remove",
    ...props
}: Omit<ComponentProps<typeof Button>, "children"> & { label?: string }) {
    return (
        <Tooltip>
            <TooltipTrigger
                render={
                    <Button
                        data-slot="attachment-remove"
                        variant="ghost"
                        size="icon-xs"
                        aria-label={label}
                        className={cn(attachmentRemoveClassName, className)}
                        {...props}
                    />
                }
            >
                <XClose />
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
        </Tooltip>
    );
}

export {
    Attachment,
    AttachmentContent,
    AttachmentIcon,
    AttachmentMeta,
    AttachmentName,
    AttachmentProgress,
} from "@registry/styles/attachment-parts";
export { AttachmentRemove };
