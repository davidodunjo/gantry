import type { ChangeEvent, MouseEvent, ReactElement } from "react";
import { cloneElement, useState } from "react";

type FileUploadTriggerProps = {
    children: ReactElement<{ onClick?: (event: MouseEvent<HTMLElement>) => void }>;
    accept?: string;
    multiple?: boolean;
    capture?: "user" | "environment";
    directory?: boolean;
    onSelect?: (files: FileList | null) => void;
};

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
