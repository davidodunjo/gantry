import type { ChangeEvent, MouseEvent, ReactElement } from "react";
import { cloneElement, useState } from "react";

type FileUploadTriggerProps = {
    // One element that opens the file dialog when pressed, usually a Button.
    children: ReactElement<{ onClick?: (event: MouseEvent<HTMLElement>) => void }>;
    // Allowed types, as for `<input accept>`: ".pdf", "image/*".
    accept?: string;
    multiple?: boolean;
    // Prefer the camera on phones.
    capture?: "user" | "environment";
    // Pick a folder instead of files.
    directory?: boolean;
    onSelect?: (files: FileList | null) => void;
};

// Opens the browser's file dialog from any pressable child, via a hidden file input. It has no
// styling and no behaviour to swap, so both bases share it. Copied from Untitled UI's File Trigger.
function FileUploadTrigger({
    children,
    accept,
    multiple,
    capture,
    directory,
    onSelect,
}: FileUploadTriggerProps) {
    const [input, setInput] = useState<HTMLInputElement | null>(null);
    const directoryProps = directory ? ({ webkitdirectory: "" } as object) : {};

    const handleClick = (event: MouseEvent<HTMLElement>) => {
        children.props.onClick?.(event);
        if (event.defaultPrevented) return;
        input?.click();
    };

    // Hands over a copy of the list, then clears the input so picking the same file twice still fires.
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { files } = event.target;
        if (files?.length) {
            const copy = new DataTransfer();
            for (const file of files) copy.items.add(file);
            onSelect?.(copy.files);
        } else {
            onSelect?.(files);
        }
        event.target.value = "";
    };

    return (
        <>
            {cloneElement(children, { onClick: handleClick })}
            <input
                ref={setInput}
                type="file"
                data-slot="file-upload-trigger"
                hidden
                tabIndex={-1}
                accept={accept}
                multiple={multiple}
                capture={capture}
                onChange={handleChange}
                {...directoryProps}
            />
        </>
    );
}

export { FileUploadTrigger };
