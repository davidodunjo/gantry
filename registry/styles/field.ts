// Label and Field's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's
// Label and HintText: a 14px medium label in text-secondary, a 14px text-tertiary hint and a red
// error, 6px between label, control and hint. Spacing is Tight: fields in a group sit 16px apart.

export const labelClassName =
    "flex cursor-default items-center gap-0.5 text-sm font-medium text-secondary-foreground select-none peer-disabled:cursor-not-allowed group-data-[disabled=true]:pointer-events-none";

export const labelRequiredClassName = "text-muted-foreground";

export const fieldSetClassName = "flex flex-col gap-3";

export const fieldLegendClassName =
    "mb-1.5 font-medium text-foreground data-[variant=label]:text-sm data-[variant=label]:text-secondary-foreground data-[variant=legend]:text-base";

export const fieldGroupClassName =
    "group/field-group @container/field-group flex w-full flex-col gap-4";

// Horizontal puts a checkbox, radio or switch beside its text, 8px apart as Untitled's are.
export const fieldClassNames = {
    base: "group/field flex w-full gap-1.5",
    vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
    horizontal:
        "flex-row items-center gap-2 has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-0.5",
    responsive:
        "flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:gap-2 @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-0.5",
} as const;

export const fieldContentClassName = "group/field-content flex flex-1 flex-col gap-0.5";

export const fieldLabelClassName =
    "group/field-label peer/field-label w-fit has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col";

export const fieldTitleClassName =
    "flex w-fit items-center gap-2 text-sm font-medium text-secondary-foreground";

export const fieldDescriptionClassName =
    "text-sm font-normal text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-foreground";

export const fieldErrorClassName = "text-sm font-normal text-destructive";

export const fieldSeparatorClassName = "relative -my-1 flex h-5 items-center text-sm";

export const fieldSeparatorLineClassName = "absolute inset-x-0 top-1/2 h-px bg-border";

export const fieldSeparatorContentClassName =
    "relative mx-auto block w-fit bg-background px-2 text-muted-foreground";
