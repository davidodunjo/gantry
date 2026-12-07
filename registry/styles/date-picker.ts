// Date Picker's and Date Range Picker's look, shared by both bases. Copied from Untitled UI's
// DatePicker and DateRangePicker: an outline button with a calendar icon opens a 16px-radius
// bg-primary panel with shadow-xl and a 1px border-secondary_alt ring, fading in under the trigger's
// end edge. Inside sit the calendar (with a date field and a Today button in the single picker),
// a presets column in the range picker on wide screens, and a footer with a top border holding
// Cancel and Apply (and the range's two date fields). Spacing is Gantry's Tight density: 16px
// around the calendar where Untitled has 20px by 24px, 12px footers where it has 16px, and footer
// buttons at their natural width on the right, as Dialog's are.
import { popupMotionClassName } from "@registry/styles/popover";

export const datePickerSizeNames = ["default", "md", "lg"] as const;

export type DatePickerSize = (typeof datePickerSizeNames)[number];

// Popover's content brings its own width, padding and column; the panel resets them.
export const datePickerContentClassName = `scrollbar-hidden z-50 flex max-h-(--available-height) w-auto max-w-(--available-width) flex-row gap-0 overflow-y-auto overscroll-contain rounded-2xl bg-popover p-0 text-popover-foreground shadow-xl ring-1 ring-border outline-hidden ${popupMotionClassName}`;

export const datePickerMainClassName = "flex min-w-0 flex-col";

export const datePickerBodyClassName = "flex p-4";

export const datePickerFooterClassName =
    "flex flex-wrap items-center justify-end gap-2 border-t border-border px-4 py-3";

export const datePickerFooterFieldsClassName =
    "me-auto flex items-center gap-2 text-base text-icon max-md:hidden";

export const datePickerFooterFieldClassName = "w-34";

export const datePickerTriggerValueClassName = "truncate";

export const datePickerPlaceholderClassName = "text-icon-hover";

// The presets column, shown beside the range calendar on wide screens. Rows are Tight's 32px menu
// rows; the chosen preset is marked by a check on the right, never a filled row.
export const datePickerPresetsClassName =
    "flex w-40 shrink-0 flex-col gap-px border-e border-border p-1 max-lg:hidden";

export const datePickerPresetClassName =
    "flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-md px-2 text-start text-sm font-medium text-secondary-foreground outline-hidden transition-colors duration-100 ease-linear hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent aria-pressed:text-foreground [&_svg]:ms-auto [&_svg]:size-4 [&_svg]:stroke-[2.25px] [&_svg]:text-foreground";

// On phones the range shows three presets as links under the calendar's header.
export const datePickerMobilePresetsClassName = "flex justify-between gap-2 px-1 lg:hidden";

export const datePickerMobileFieldsClassName =
    "flex items-center gap-2 text-base text-icon md:hidden";

export type DatePickerCommonProps = {
    placeholder?: string;
    size?: DatePickerSize;
    min?: string;
    max?: string;
    unavailable?: (date: string) => boolean;
    disabled?: boolean;
    locale?: string;
    weekStartsOn?: number;
    // Which edge of the trigger the panel lines up with. Untitled opens it under the end edge.
    align?: "start" | "center" | "end";
    className?: string;
    id?: string;
    "aria-label"?: string;
    "aria-invalid"?: boolean;
};

export type DatePickerProps = DatePickerCommonProps & {
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string | null) => void;
};

export type DateRangePickerProps = DatePickerCommonProps & {
    value?: [string, string] | null;
    defaultValue?: [string, string] | null;
    onValueChange?: (value: [string, string] | null) => void;
};
