// A labelled set of options, styled as Untitled UI's "button-border" tabs.
const optionLabelOverrides: Record<string, string> = {
    xs: "Extra small",
    md: "Medium",
    lg: "Large",
    xl: "Extra large",
};

type PlaygroundControlProps<Option extends string> = {
    label: string;
    options: readonly Option[];
    value: Option;
    onChange: (option: Option) => void;
    optionLabels?: Partial<Record<Option, string>>;
    isLabelHidden?: boolean;
};

function formatOptionLabel(option: string) {
    return (
        optionLabelOverrides[option] ??
        `${option[0].toUpperCase()}${option.slice(1).replaceAll("-", " ")}`
    );
}

function PlaygroundControl<Option extends string>({
    label,
    options,
    value,
    onChange,
    optionLabels,
    isLabelHidden = false,
}: PlaygroundControlProps<Option>) {
    return (
        <div role="group" aria-label={label} className="max-w-full min-w-0">
            {!isLabelHidden && <p className="mb-1.5 text-sm text-muted-foreground">{label}</p>}

            <div className="flex w-fit max-w-full flex-wrap gap-1 rounded-[10px] bg-secondary p-1 ring-1 ring-border ring-inset">
                {options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        aria-pressed={value === option}
                        onClick={() => onChange(option)}
                        className="flex-auto cursor-pointer rounded-md px-2.5 py-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground outline-ring transition-[color,background-color,box-shadow] duration-100 ease-linear hover:bg-background hover:text-secondary-foreground hover:shadow-sm focus-visible:outline-2 focus-visible:-outline-offset-2 aria-pressed:bg-background aria-pressed:text-secondary-foreground aria-pressed:shadow-sm"
                    >
                        {optionLabels?.[option] ?? formatOptionLabel(option)}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default PlaygroundControl;
