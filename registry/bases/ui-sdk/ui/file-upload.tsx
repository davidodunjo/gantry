import { Tooltip, TooltipContent, TooltipTrigger } from "@registry/bases/ui-sdk/ui/tooltip";
import { buttonVariants } from "@registry/styles/button";
import type { FileUploadItemProps } from "@registry/styles/file-upload";
import { FileUploadItemView } from "@registry/styles/file-upload-parts";
import { Trash01 } from "@untitledui/icons";

export { formatFileSize } from "@registry/styles/file-upload";
export type { FileUploadDropZoneProps, FileUploadItemProps } from "@registry/styles/file-upload";
export { FileUpload, FileUploadDropZone, FileUploadList } from "@registry/styles/file-upload-parts";

// One file in the list. Its quiet delete button wears this base's Tooltip.
function FileUploadItem({ onDelete, ...props }: FileUploadItemProps) {
    return (
        <FileUploadItemView
            {...props}
            deleteAction={
                <Tooltip>
                    <TooltipTrigger
                        render={
                            <button
                                type="button"
                                aria-label={`Delete ${props.name}`}
                                className={buttonVariants({ variant: "ghost", size: "icon-xs" })}
                            />
                        }
                        onClick={onDelete}
                    >
                        <Trash01 />
                    </TooltipTrigger>
                    <TooltipContent>Delete</TooltipContent>
                </Tooltip>
            }
        />
    );
}

export { FileUploadItem };
