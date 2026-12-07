import { Check } from "@untitledui/icons";
import {
    type ComponentProps,
    createContext,
    type KeyboardEvent,
    type ReactNode,
    use,
    useId,
    useRef,
    useState,
} from "react";
import { cn } from "@/lib/utils";
import {
    questionnaireClassName,
    questionnaireDescriptionClassName,
    questionnaireFooterClassName,
    questionnaireHeaderClassName,
    questionnaireOptionClassName,
    questionnaireOptionHintClassName,
    questionnaireOptionLabelClassName,
    questionnaireOptionMarkClassName,
    questionnaireOptionsClassName,
    questionnaireOptionTextClassName,
    questionnaireTitleClassName,
} from "./questionnaire";

type QuestionnaireContextValue = {
    value: string[];
    isMultiple: boolean;
    toggle: (optionValue: string) => void;
    titleId: string;
};

const QuestionnaireContext = createContext<QuestionnaireContextValue | null>(null);

function useQuestionnaire() {
    const context = use(QuestionnaireContext);
    if (!context) throw new Error("Questionnaire parts must sit inside <Questionnaire>.");
    return context;
}

type QuestionnaireProps = Omit<ComponentProps<"form">, "onSubmit" | "defaultValue"> & {
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    // Pick several answers (checkboxes) instead of one (radios).
    multiple?: boolean;
    onSubmit?: (value: string[]) => void;
};

// The question and its answers, as a form. It has no overlay or popup to swap, so both bases
// share it. One answer is a radio group (arrows move and pick), several are checkboxes (Space
// toggles); the number keys 1 to 9 pick the matching row from anywhere inside.
function Questionnaire({
    className,
    value: valueProp,
    defaultValue = [],
    onValueChange,
    multiple = false,
    onSubmit,
    children,
    ...props
}: QuestionnaireProps) {
    const [inner, setInner] = useState(defaultValue);
    const titleId = useId();
    const value = valueProp ?? inner;

    function change(next: string[]) {
        setInner(next);
        onValueChange?.(next);
    }

    function toggle(optionValue: string) {
        if (!multiple) return change([optionValue]);
        change(
            value.includes(optionValue)
                ? value.filter((item) => item !== optionValue)
                : [...value, optionValue],
        );
    }

    return (
        <QuestionnaireContext value={{ value, isMultiple: multiple, toggle, titleId }}>
            <form
                data-slot="questionnaire"
                aria-labelledby={titleId}
                className={cn(questionnaireClassName, className)}
                onSubmit={(event) => {
                    event.preventDefault();
                    onSubmit?.(value);
                }}
                {...props}
            >
                {children}
            </form>
        </QuestionnaireContext>
    );
}

function QuestionnaireHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="questionnaire-header"
            className={cn(questionnaireHeaderClassName, className)}
            {...props}
        />
    );
}

function QuestionnaireTitle({ className, children, ...props }: ComponentProps<"h3">) {
    const { titleId } = useQuestionnaire();

    return (
        <h3
            id={titleId}
            data-slot="questionnaire-title"
            className={cn(questionnaireTitleClassName, className)}
            {...props}
        >
            {children}
        </h3>
    );
}

function QuestionnaireDescription({ className, ...props }: ComponentProps<"p">) {
    return (
        <p
            data-slot="questionnaire-description"
            className={cn(questionnaireDescriptionClassName, className)}
            {...props}
        />
    );
}

function QuestionnaireOptions({ className, onKeyDown, ...props }: ComponentProps<"div">) {
    const { isMultiple, titleId } = useQuestionnaire();

    function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        onKeyDown?.(event);
        const digit = Number(event.key);
        const target = event.target as HTMLElement;
        if (!Number.isInteger(digit) || digit < 1 || event.metaKey || event.ctrlKey || event.altKey)
            return;
        if (target.closest("input, textarea, select, [contenteditable]")) return;
        const option = event.currentTarget.querySelectorAll<HTMLElement>(
            '[data-slot="questionnaire-option"]',
        )[digit - 1];
        if (!option) return;
        event.preventDefault();
        option.click();
        option.focus();
    }

    return (
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- the role is set below; the handler is the number-key shortcut
        <div
            data-slot="questionnaire-options"
            role={isMultiple ? "group" : "radiogroup"}
            aria-labelledby={titleId}
            onKeyDown={handleKeyDown}
            className={cn(questionnaireOptionsClassName, className)}
            {...props}
        />
    );
}

type QuestionnaireOptionProps = Omit<ComponentProps<"button">, "value" | "children"> & {
    value: string;
    label: ReactNode;
    // One muted line under the label.
    hint?: ReactNode;
};

function QuestionnaireOption({
    className,
    value,
    label,
    hint,
    disabled,
    onKeyDown,
    ...props
}: QuestionnaireOptionProps) {
    const { value: selected, isMultiple, toggle } = useQuestionnaire();
    const ref = useRef<HTMLButtonElement>(null);
    const isChecked = selected.includes(value);
    // Radios keep one tab stop, the picked row; while nothing is picked every row can be tabbed to.
    const isTabStop = isMultiple || isChecked || selected.length === 0;

    function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
        onKeyDown?.(event);
        if (isMultiple || event.defaultPrevented) return;
        const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        const rows = [
            ...(ref.current?.parentElement?.querySelectorAll<HTMLButtonElement>(
                '[data-slot="questionnaire-option"]:not([data-disabled])',
            ) ?? []),
        ];
        const next = rows[(rows.indexOf(event.currentTarget) + step + rows.length) % rows.length];
        event.preventDefault();
        next?.focus();
        next?.click();
    }

    return (
        <button
            ref={ref}
            type="button"
            role={isMultiple ? "checkbox" : "radio"}
            aria-checked={isChecked}
            data-slot="questionnaire-option"
            data-checked={isChecked || undefined}
            data-disabled={disabled || undefined}
            disabled={disabled}
            tabIndex={isTabStop ? 0 : -1}
            className={cn(questionnaireOptionClassName, className)}
            onClick={() => toggle(value)}
            onKeyDown={handleKeyDown}
            {...props}
        >
            <span className={questionnaireOptionTextClassName}>
                <span className={questionnaireOptionLabelClassName}>{label}</span>
                {hint && <span className={questionnaireOptionHintClassName}>{hint}</span>}
            </span>
            <span aria-hidden className={questionnaireOptionMarkClassName}>
                <span />
                <Check />
            </span>
        </button>
    );
}

function QuestionnaireFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="questionnaire-footer"
            className={cn(questionnaireFooterClassName, className)}
            {...props}
        />
    );
}

export {
    Questionnaire,
    QuestionnaireDescription,
    QuestionnaireFooter,
    QuestionnaireHeader,
    QuestionnaireOption,
    QuestionnaireOptions,
    QuestionnaireTitle,
};
