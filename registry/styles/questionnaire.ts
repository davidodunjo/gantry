// Questionnaire's look: a question an agent asks mid-conversation, answered by picking from rows.
// Untitled's card surface (12px radius, border-secondary ring, shadow-xs) with Tight padding, then
// two-line option rows (`h-auto` 32px minimum, label over a muted hint) in the menu-row style:
// the row's number is its shortcut and the selected row shows a check in the same place (duet
// idea 2), so nothing is raised or filled.
export const questionnaireClassName =
    "flex w-full flex-col gap-3 rounded-xl bg-card p-3 text-sm shadow-xs ring-1 ring-border ring-inset";

export const questionnaireHeaderClassName = "flex flex-col gap-0.5";

export const questionnaireTitleClassName = "text-sm leading-5 font-medium text-foreground";

export const questionnaireDescriptionClassName = "text-xs leading-4.5 text-muted-foreground";

export const questionnaireOptionsClassName = "flex flex-col gap-px [counter-reset:option]";

export const questionnaireOptionClassName =
    "group/option flex [counter-increment:option] min-h-8 w-full cursor-pointer items-center gap-2 rounded-md px-1.5 py-1 text-start outline-ring transition-colors duration-100 ease-linear select-none hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-transparent";

export const questionnaireOptionTextClassName = "flex min-w-0 flex-1 flex-col";

export const questionnaireOptionLabelClassName = "text-sm leading-4 font-medium text-foreground";

export const questionnaireOptionHintClassName = "mt-0.5 text-xs leading-4 text-muted-foreground";

// The number and the check share one 20px slot: the number fades out as the check fades in.
export const questionnaireOptionMarkClassName =
    "relative flex size-5 shrink-0 items-center justify-center text-xs text-muted-foreground tabular-nums [&>span]:before:content-[counter(option)] [&>svg]:absolute [&>svg]:size-4 [&>svg]:stroke-[2.25px] [&>svg]:text-foreground [&>svg]:opacity-0 group-data-[checked]/option:[&>svg]:opacity-100 group-data-[checked]/option:[&>span]:opacity-0";

export const questionnaireFooterClassName =
    "flex items-center justify-end gap-2 max-sm:flex-col-reverse max-sm:[&>*]:w-full";
