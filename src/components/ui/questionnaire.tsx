import { Questionnaire as QuestionnairePrimitive } from "@shadcn/react/questionnaire";
import { Check } from "@untitledui/icons";
import { cn } from "cn";
import type { ComponentProps } from "react";
import { type Button, buttonVariants } from "@/components/ui/button";

type QuestionnaireButtonProps = Pick<ComponentProps<typeof Button>, "size" | "variant">;

function Questionnaire({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Root>) {
    return (
        <QuestionnairePrimitive.Root
            data-slot="questionnaire"
            className={cn("flex w-full min-w-0 flex-col gap-4", className)}
            {...props}
        />
    );
}

function QuestionnaireProgress({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Progress>) {
    return (
        <QuestionnairePrimitive.Progress
            data-slot="questionnaire-progress"
            className={cn(
                "min-h-[1lh] w-fit min-w-[14ch] text-xs font-medium text-muted-foreground tabular-nums",
                className,
            )}
            {...props}
        />
    );
}

function QuestionnaireItem({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Item>) {
    return (
        <QuestionnairePrimitive.Item
            data-slot="questionnaire-item"
            className={cn(
                "flex min-w-0 flex-col gap-4 border-0 p-0 outline-none data-hidden:hidden",
                className,
            )}
            {...props}
        />
    );
}

function QuestionnaireTitle({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Title>) {
    return (
        <QuestionnairePrimitive.Title
            data-slot="questionnaire-title"
            className={cn(
                "mb-1 text-base leading-6 font-medium text-pretty text-foreground [&:not(:has(~[data-slot=questionnaire-description]))]:mb-4",
                className,
            )}
            {...props}
        />
    );
}

function QuestionnaireDescription({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Description>) {
    return (
        <QuestionnairePrimitive.Description
            data-slot="questionnaire-description"
            className={cn("text-sm font-normal text-pretty text-muted-foreground", className)}
            {...props}
        />
    );
}

function QuestionnaireChoices({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Choices>) {
    return (
        <QuestionnairePrimitive.Choices
            data-slot="questionnaire-choices"
            className={cn("group/questionnaire-choices grid min-w-0 gap-2", className)}
            {...props}
        />
    );
}

function QuestionnaireChoice({
    children,
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Choice>) {
    return (
        <QuestionnairePrimitive.Choice
            data-slot="questionnaire-choice"
            className={cn(
                "group/questionnaire-choice relative flex min-h-11 cursor-pointer items-start gap-3 rounded-xl bg-card px-4 py-3 text-start text-sm text-foreground ring-1 ring-border transition-[background-color,box-shadow] duration-100 ease-linear select-none ring-inset hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_3%)] has-[>input:focus-visible]:outline-2 has-[>input:focus-visible]:outline-offset-2 has-[>input:focus-visible]:outline-ring data-invalid:ring-destructive/40 data-checked:ring-2 data-checked:ring-primary data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
                className,
            )}
            {...props}
        >
            <QuestionnairePrimitive.ChoiceInput
                data-slot="questionnaire-choice-input"
                className="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
            />
            <span
                aria-hidden="true"
                data-slot="questionnaire-choice-indicator"
                className="pointer-events-none relative mt-0.5 grid size-4 shrink-0 place-content-center rounded-[4px] bg-card text-primary-foreground ring-1 ring-input transition-[background-color,box-shadow] duration-100 ease-linear ring-inset group-data-[type=radio]/questionnaire-choice:rounded-full group-data-checked/questionnaire-choice:bg-primary group-data-checked/questionnaire-choice:ring-primary"
            >
                <span
                    data-slot="questionnaire-choice-indicator-dot"
                    className="size-1.5 scale-75 rounded-full bg-primary-foreground opacity-0 transition-[opacity,scale] duration-100 ease-linear group-data-[type=checkbox]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:scale-100 group-data-checked/questionnaire-choice:opacity-100"
                />
                <Check
                    data-slot="questionnaire-choice-indicator-check"
                    className="hidden size-3 stroke-[3.5] group-data-[type=checkbox]/questionnaire-choice:group-data-checked/questionnaire-choice:block"
                />
            </span>
            <QuestionnairePrimitive.ChoiceLabel
                data-slot="questionnaire-choice-label"
                className="flex min-w-0 flex-1 flex-col gap-0.5 leading-5 font-medium"
            >
                {children}
            </QuestionnairePrimitive.ChoiceLabel>
            <QuestionnairePrimitive.ChoiceShortcut
                data-slot="questionnaire-choice-shortcut"
                className="pointer-events-none ms-auto hidden h-5 min-w-5 shrink-0 items-center justify-center rounded px-1 text-xs font-medium text-muted-foreground ring-1 ring-border ring-inset group-data-[shortcut]/questionnaire-choice:inline-flex"
            />
        </QuestionnairePrimitive.Choice>
    );
}

function QuestionnaireChoiceDescription({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="questionnaire-choice-description"
            className={cn("font-normal text-muted-foreground", className)}
            {...props}
        />
    );
}

function QuestionnaireInput({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Input>) {
    return (
        <div data-slot="questionnaire-input-wrapper" className="relative w-full min-w-0">
            <QuestionnairePrimitive.Input
                data-slot="questionnaire-input"
                className={cn(
                    "h-11 w-full min-w-0 rounded-xl bg-card px-4 text-sm text-foreground shadow-xs ring-1 ring-input transition-shadow duration-100 ease-linear outline-none ring-inset placeholder:font-normal placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground aria-invalid:ring-destructive/40 data-filled:ring-2 data-filled:ring-primary",
                    className,
                )}
                {...props}
            />
        </div>
    );
}

function QuestionnaireError({
    className,
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Error>) {
    return (
        <QuestionnairePrimitive.Error
            data-slot="questionnaire-error"
            className={cn("-mt-2 text-sm font-normal text-destructive", className)}
            {...props}
        />
    );
}

function QuestionnaireActions({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="questionnaire-actions"
            className={cn(
                "grid w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2",
                className,
            )}
            {...props}
        />
    );
}

function QuestionnairePrevious({
    children,
    className,
    size = "default",
    variant = "outline",
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Previous> & QuestionnaireButtonProps) {
    return (
        <QuestionnairePrimitive.Previous
            data-slot="questionnaire-previous"
            className={cn(
                buttonVariants({ size, variant }),
                "col-start-1 row-start-1 justify-self-start data-hidden:hidden",
                className,
            )}
            {...props}
        >
            {children ?? "Previous"}
        </QuestionnairePrimitive.Previous>
    );
}

function QuestionnaireSkip({
    children,
    className,
    size = "default",
    variant = "ghost",
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Skip> & QuestionnaireButtonProps) {
    return (
        <QuestionnairePrimitive.Skip
            data-slot="questionnaire-skip"
            className={cn(
                buttonVariants({ size, variant }),
                "col-start-2 row-start-1 justify-self-end data-hidden:hidden",
                className,
            )}
            {...props}
        >
            {children ?? "Skip"}
        </QuestionnairePrimitive.Skip>
    );
}

function QuestionnaireNext({
    children,
    className,
    size = "default",
    variant = "default",
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Next> & QuestionnaireButtonProps) {
    return (
        <QuestionnairePrimitive.Next
            data-slot="questionnaire-next"
            className={cn(
                buttonVariants({ size, variant }),
                "col-start-3 row-start-1 justify-self-end data-hidden:hidden",
                className,
            )}
            {...props}
        >
            {children ?? "Next"}
        </QuestionnairePrimitive.Next>
    );
}

function QuestionnaireSubmit({
    children,
    className,
    size = "default",
    variant = "default",
    ...props
}: ComponentProps<typeof QuestionnairePrimitive.Submit> & QuestionnaireButtonProps) {
    return (
        <QuestionnairePrimitive.Submit
            data-slot="questionnaire-submit"
            className={cn(
                buttonVariants({ size, variant }),
                "col-start-3 row-start-1 justify-self-end data-hidden:hidden",
                className,
            )}
            {...props}
        >
            {children ?? "Submit"}
        </QuestionnairePrimitive.Submit>
    );
}

export {
    Questionnaire,
    QuestionnaireActions,
    QuestionnaireChoice,
    QuestionnaireChoiceDescription,
    QuestionnaireChoices,
    QuestionnaireDescription,
    QuestionnaireError,
    QuestionnaireInput,
    QuestionnaireItem,
    QuestionnaireNext,
    QuestionnairePrevious,
    QuestionnaireProgress,
    QuestionnaireSkip,
    QuestionnaireSubmit,
    QuestionnaireTitle,
};
