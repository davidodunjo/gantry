import {
    comboboxChipClassName,
    comboboxChipRemoveClassName,
    comboboxEmptyClassName,
    comboboxFieldClassName,
    comboboxFieldSizeClassNames,
    comboboxInputClassName,
} from "@registry/styles/combobox";
import {
    selectContentClassName,
    selectItemClassName,
    selectItemIndicatorClassName,
    selectItemTextClassName,
    selectListClassName,
} from "@registry/styles/select";
import SelectScrollArrow, { SelectScrollListContext } from "@registry/styles/select-scroll-arrows";
import { Check, SearchSm, XClose } from "@untitledui/icons";
import { type CSSProperties, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import SampleSection from "@/components/samples/duet/SampleSection";
import SampleStage from "@/components/samples/refinements/SampleStage";
import SampleSwitch from "@/components/samples/refinements/SampleSwitch";
import scrollWithin from "@/components/samples/refinements/scrollWithin";
import { cn } from "@/lib/utils";

const countries = [
    "Argentina",
    "Australia",
    "Brazil",
    "Canada",
    "Chile",
    "Denmark",
    "Egypt",
    "Finland",
    "France",
    "Germany",
    "Ghana",
    "India",
    "Ireland",
    "Italy",
    "Japan",
    "Kenya",
    "Mexico",
    "Netherlands",
    "Nigeria",
    "Norway",
    "Portugal",
    "Spain",
    "Sweden",
    "United Kingdom",
];

// Room the field keeps for typing, and what the "+3" chip needs, when chips collapse.
const inputRoom = 64;
const moreChipRoom = 36;
const chipGap = 6;

function ComboboxChipsSample() {
    const [hasArrows, setHasArrows] = useState(true);
    const [collapsesChips, setCollapsesChips] = useState(true);
    const [selected, setSelected] = useState([
        "Nigeria",
        "Ghana",
        "Kenya",
        "United Kingdom",
        "Canada",
        "Japan",
    ]);
    const [query, setQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [fitCount, setFitCount] = useState(selected.length);
    const listRef = useRef<HTMLDivElement>(null);
    const fieldRef = useRef<HTMLDivElement>(null);
    const measureRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const listId = useId();

    const matches = countries.filter((country) =>
        country.toLowerCase().includes(query.trim().toLowerCase()),
    );
    const active = matches[Math.min(activeIndex, matches.length - 1)];
    const isCollapsed = collapsesChips && !isFocused && fitCount < selected.length;
    const shownChips = isCollapsed ? selected.slice(0, fitCount) : selected;

    // Count how many chips fit on one line beside the input and a "+3" chip, from a hidden copy of
    // every chip at its natural width.
    useLayoutEffect(() => {
        const field = fieldRef.current;
        const measure = measureRef.current;
        if (!field || !measure) return;

        function count() {
            if (!field || !measure) return;
            const style = getComputedStyle(field);
            const room =
                field.clientWidth -
                Number.parseFloat(style.paddingLeft) -
                Number.parseFloat(style.paddingRight) -
                16 - // the search icon
                8 -
                inputRoom;
            const widths = [...measure.children].map((chip) => (chip as HTMLElement).offsetWidth);
            let used = 0;
            let fits = 0;
            for (const [index, width] of widths.entries()) {
                const isLast = index === widths.length - 1;
                const needed = used + width + (isLast ? 0 : moreChipRoom + chipGap);
                if (needed > room) break;
                used += width + chipGap;
                fits++;
            }
            setFitCount(Math.max(1, fits));
        }

        count();
        const observer = new ResizeObserver(count);
        observer.observe(field);
        return () => observer.disconnect();
    }, [selected]);

    useEffect(() => {
        const list = listRef.current;
        const item = active && list?.querySelector<HTMLElement>(`[data-value="${active}"]`);
        if (list && item) scrollWithin(list, item, hasArrows ? 28 : 0);
    }, [active, hasArrows]);

    function toggle(country: string) {
        setSelected((current) =>
            current.includes(country)
                ? current.filter((value) => value !== country)
                : [...current, country],
        );
        setQuery("");
    }

    function handleKeyDown(event: React.KeyboardEvent) {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            if (!isOpen) return setIsOpen(true);
            const delta = event.key === "ArrowDown" ? 1 : -1;
            setActiveIndex((index) => Math.min(Math.max(index + delta, 0), matches.length - 1));
        } else if (event.key === "Enter" && isOpen && active) {
            event.preventDefault();
            toggle(active);
        } else if (event.key === "Escape" && isOpen) {
            event.preventDefault();
            setIsOpen(false);
        } else if (event.key === "Backspace" && query === "" && selected.length > 0) {
            setSelected((current) => current.slice(0, -1));
        }
    }

    return (
        <SampleSection
            title="8. Combobox: Select's arrows, chips that fold"
            bet="The list scrolls with Select's hover arrows and thin indicator, and a long selection folds to one line with a “+3” chip until you edit it."
        >
            <SampleStage
                controls={
                    <>
                        <SampleSwitch
                            label="Scroll arrows"
                            checked={hasArrows}
                            onCheckedChange={setHasArrows}
                        />
                        <SampleSwitch
                            label="Fold chips"
                            checked={collapsesChips}
                            onCheckedChange={setCollapsesChips}
                        />
                    </>
                }
                status={`${selected.length} selected. Click outside to fold the chips; rest on the list's bottom edge to scroll.`}
            >
                <div
                    className="relative w-full max-w-80"
                    onFocus={() => setIsFocused(true)}
                    onBlur={(event) => {
                        if (event.currentTarget.contains(event.relatedTarget)) return;
                        setIsFocused(false);
                        setIsOpen(false);
                    }}
                >
                    <div
                        ref={fieldRef}
                        role="presentation"
                        onMouseDown={(event) => {
                            if (event.target === inputRef.current) return;
                            event.preventDefault();
                            inputRef.current?.focus();
                            setIsOpen(true);
                        }}
                        className={cn(
                            comboboxFieldClassName,
                            comboboxFieldSizeClassNames.default,
                            "h-auto min-h-9 flex-wrap gap-1.5 py-1.5",
                        )}
                    >
                        <SearchSm />
                        {shownChips.map((country) => (
                            <span key={country} className={comboboxChipClassName}>
                                {country}
                                <button
                                    type="button"
                                    tabIndex={-1}
                                    aria-label={`Remove ${country}`}
                                    onMouseDown={(event) => event.preventDefault()}
                                    onClick={() => toggle(country)}
                                    className={comboboxChipRemoveClassName}
                                >
                                    <XClose />
                                </button>
                            </span>
                        ))}
                        {isCollapsed && (
                            <span className={cn(comboboxChipClassName, "pe-2")}>
                                +{selected.length - fitCount}
                            </span>
                        )}
                        <input
                            ref={inputRef}
                            role="combobox"
                            aria-label="Countries"
                            aria-expanded={isOpen}
                            aria-controls={listId}
                            aria-activedescendant={
                                isOpen && active ? `${listId}-${active}` : undefined
                            }
                            placeholder={selected.length ? "" : "Search countries…"}
                            value={query}
                            onChange={(event) => {
                                setQuery(event.target.value);
                                setActiveIndex(0);
                                setIsOpen(true);
                            }}
                            onClick={() => setIsOpen(true)}
                            onKeyDown={handleKeyDown}
                            className={cn(comboboxInputClassName, "min-w-16")}
                        />
                    </div>

                    {/* Every chip at its natural width, off screen, for the fold to measure. */}
                    <div
                        ref={measureRef}
                        aria-hidden="true"
                        className="invisible absolute top-0 left-0 flex gap-1.5 whitespace-nowrap"
                    >
                        {selected.map((country) => (
                            <span key={country} className={comboboxChipClassName}>
                                {country}
                                <span className={comboboxChipRemoveClassName}>
                                    <XClose />
                                </span>
                            </span>
                        ))}
                    </div>

                    {isOpen && (
                        <div
                            className={cn(
                                selectContentClassName("default"),
                                "absolute top-full mt-1 w-full",
                            )}
                            // No anchoring library here, so cap the height the way Select gets it.
                            style={{ "--available-height": "100dvh" } as CSSProperties}
                        >
                            <SelectScrollListContext.Provider value={listRef}>
                                {hasArrows && <SelectScrollArrow direction="up" />}
                                <div
                                    ref={listRef}
                                    id={listId}
                                    role="listbox"
                                    aria-multiselectable="true"
                                    aria-label="Countries"
                                    className={
                                        hasArrows
                                            ? selectListClassName
                                            : selectListClassName.replace("scroll-indicator ", "")
                                    }
                                >
                                    {matches.length === 0 && (
                                        <p className={comboboxEmptyClassName}>
                                            No countries found.
                                        </p>
                                    )}
                                    {matches.map((country, index) => {
                                        const isSelected = selected.includes(country);
                                        return (
                                            <div
                                                key={country}
                                                id={`${listId}-${country}`}
                                                role="option"
                                                tabIndex={-1}
                                                onKeyDown={handleKeyDown}
                                                aria-selected={isSelected}
                                                data-value={country}
                                                data-highlighted={country === active || undefined}
                                                data-selected={isSelected || undefined}
                                                onPointerMove={() => setActiveIndex(index)}
                                                onMouseDown={(event) => event.preventDefault()}
                                                onClick={() => toggle(country)}
                                                className={selectItemClassName("default")}
                                            >
                                                <span className={selectItemTextClassName}>
                                                    {country}
                                                </span>
                                                {isSelected && (
                                                    <span className={selectItemIndicatorClassName}>
                                                        <Check />
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                                {hasArrows && <SelectScrollArrow direction="down" />}
                            </SelectScrollListContext.Provider>
                        </div>
                    )}
                </div>
            </SampleStage>
        </SampleSection>
    );
}

export default ComboboxChipsSample;
