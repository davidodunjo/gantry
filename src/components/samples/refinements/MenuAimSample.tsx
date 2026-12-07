import { Button } from "@registry/bases/ui-sdk/ui/button";
import {
    contextMenuContentClassName,
    menuContentClassName,
    menuItemClassName,
    menuSeparatorClassName,
    menuShortcutClassName,
    menuSubContentClassName,
    menuSubmenuSideOffset,
    menuSubTriggerClassName,
    menuSubTriggerIconClassName,
} from "@registry/styles/menu";
import {
    ChevronDown,
    ChevronRight,
    Edit03,
    Folder,
    Share07,
    Trash01,
    User01,
} from "@untitledui/icons";
import {
    type ComponentType,
    type CSSProperties,
    Fragment,
    type RefObject,
    useEffect,
    useId,
    useLayoutEffect,
    useRef,
    useState,
} from "react";
import SampleSection from "@/components/samples/duet/SampleSection";
import SampleStage from "@/components/samples/refinements/SampleStage";
import SampleSwitch from "@/components/samples/refinements/SampleSwitch";
import { cn } from "@/lib/utils";

type MenuEntry = {
    label: string;
    Icon: ComponentType;
    letter?: string;
    sub?: string[];
    isDestructive?: boolean;
};

const entries: MenuEntry[] = [
    { label: "Profile", Icon: User01, letter: "P" },
    { label: "Rename", Icon: Edit03, letter: "R" },
    { label: "Move to", Icon: Folder, sub: ["Inbox", "Archive", "Projects", "Later"] },
    { label: "Share", Icon: Share07, sub: ["Copy link", "Email", "Slack"] },
    { label: "Delete", Icon: Trash01, letter: "D", isDestructive: true },
];

const submenuWidth = 200;
const edgeMargin = 8;
// While aiming, a pointer that stops for this long is treated as resting where it is.
const aimRestMilliseconds = 250;

type Point = { x: number; y: number };

type Options = { aims: boolean; showsArea: boolean; hasLetters: boolean };

// True when `point` lies in the triangle from `apex` to the submenu's near edge.
function isInTriangle(point: Point, apex: Point, top: Point, bottom: Point) {
    const side = (a: Point, b: Point, c: Point) =>
        (a.x - c.x) * (b.y - c.y) - (b.x - c.x) * (a.y - c.y);
    const d1 = side(point, apex, top);
    const d2 = side(point, top, bottom);
    const d3 = side(point, bottom, apex);
    const hasNegative = d1 < 0 || d2 < 0 || d3 < 0;
    const hasPositive = d1 > 0 || d2 > 0 || d3 > 0;
    return !(hasNegative && hasPositive);
}

type AimMenuProps = Options & {
    position: Point;
    isContext: boolean;
    anchorRef: RefObject<HTMLElement | null>;
    onClose: () => void;
    onRun: (label: string) => void;
};

// A menu built for this sample, styled with Gantry's menu classes: hover and keyboard as the real
// Dropdown Menu, plus pointer aiming toward submenus and single-letter shortcuts.
function AimMenu({
    position,
    isContext,
    anchorRef,
    onClose,
    onRun,
    aims,
    showsArea,
    hasLetters,
}: AimMenuProps) {
    const id = useId();
    const rootRef = useRef<HTMLDivElement>(null);
    const subRef = useRef<HTMLDivElement>(null);
    const lastPointRef = useRef<Point | null>(null);
    const aimTimerRef = useRef<number | null>(null);
    const [highlight, setHighlight] = useState(-1);
    const [openSub, setOpenSub] = useState(-1);
    const [subHighlight, setSubHighlight] = useState(-1);
    const [subPosition, setSubPosition] = useState<Point & { side: "left" | "right" }>({
        x: 0,
        y: 0,
        side: "right",
    });
    const [area, setArea] = useState<Point[] | null>(null);
    const [rootPosition, setRootPosition] = useState(position);

    // Keep the menu on screen.
    useLayoutEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        setRootPosition({
            x: Math.max(
                edgeMargin,
                Math.min(position.x, window.innerWidth - root.offsetWidth - edgeMargin),
            ),
            y: Math.max(
                edgeMargin,
                Math.min(position.y, window.innerHeight - root.offsetHeight - edgeMargin),
            ),
        });
        root.focus({ preventScroll: true });
    }, [position]);

    useEffect(() => {
        function handlePointerDown(event: PointerEvent) {
            const target = event.target as Node;
            if (rootRef.current?.contains(target) || subRef.current?.contains(target)) return;
            if (anchorRef.current?.contains(target)) return;
            onClose();
        }
        // Runs after the items' own handlers, so they still see the previous point.
        function handlePointerMove(event: PointerEvent) {
            lastPointRef.current = { x: event.clientX, y: event.clientY };
        }
        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("scroll", onClose, { passive: true });
        window.addEventListener("resize", onClose);
        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("scroll", onClose);
            window.removeEventListener("resize", onClose);
            clearAimTimer();
        };
    }, [anchorRef, onClose]);

    function clearAimTimer() {
        if (aimTimerRef.current !== null) window.clearTimeout(aimTimerRef.current);
        aimTimerRef.current = null;
    }

    function openSubmenu(index: number, highlightFirst = false) {
        const trigger = document.getElementById(`${id}-${index}`);
        const root = rootRef.current;
        if (!trigger || !root) return;
        const rootRect = root.getBoundingClientRect();
        const top = trigger.getBoundingClientRect().top - 4;
        const right = rootRect.right + menuSubmenuSideOffset;
        const left = rootRect.left - submenuWidth - menuSubmenuSideOffset;
        const side =
            right + submenuWidth <= window.innerWidth - edgeMargin || left < edgeMargin
                ? "right"
                : "left";
        const x =
            side === "right"
                ? Math.min(right, window.innerWidth - submenuWidth - edgeMargin)
                : left;
        setSubPosition({ x, y: top, side });
        setOpenSub(index);
        setSubHighlight(highlightFirst ? 0 : -1);
    }

    function closeSubmenu() {
        setOpenSub(-1);
        setSubHighlight(-1);
        setArea(null);
    }

    // The near corners of the open submenu, the base of the aiming triangle.
    function submenuEdge(): [Point, Point] | null {
        const sub = subRef.current?.getBoundingClientRect();
        if (!sub) return null;
        const x = subPosition.side === "right" ? sub.left : sub.right;
        return [
            { x, y: sub.top },
            { x, y: sub.bottom },
        ];
    }

    function isAimingAtSubmenu(point: Point) {
        const edge = submenuEdge();
        const apex = lastPointRef.current;
        if (!edge || !apex) return false;
        const isHeadingOver = subPosition.side === "right" ? point.x >= apex.x : point.x <= apex.x;
        return isHeadingOver && isInTriangle(point, apex, edge[0], edge[1]);
    }

    function rest(index: number) {
        clearAimTimer();
        setHighlight(index);
        if (entries[index].sub) {
            if (openSub !== index) openSubmenu(index);
        } else closeSubmenu();
    }

    function handleItemPointerMove(event: React.PointerEvent, index: number) {
        if (event.pointerType !== "mouse") return;
        const point = { x: event.clientX, y: event.clientY };
        if (showsArea && openSub >= 0 && lastPointRef.current) {
            const edge = submenuEdge();
            if (edge) setArea([lastPointRef.current, ...edge]);
        }
        if (aims && openSub >= 0 && index !== openSub && isAimingAtSubmenu(point)) {
            // On its way to the submenu: leave everything as it is unless the pointer settles here.
            clearAimTimer();
            aimTimerRef.current = window.setTimeout(() => rest(index), aimRestMilliseconds);
            return;
        }
        if (
            index !== highlight ||
            (entries[index].sub && openSub !== index) ||
            (!entries[index].sub && openSub >= 0)
        ) {
            rest(index);
        }
    }

    function run(label: string) {
        onRun(label);
        onClose();
    }

    function activate(index: number) {
        const entry = entries[index];
        if (entry.sub) openSubmenu(index, true);
        else run(entry.label);
    }

    function handleKeyDown(event: React.KeyboardEvent) {
        const inSub = openSub >= 0 && subHighlight >= 0;
        const subItems = inSub ? (entries[openSub].sub ?? []) : [];
        const step = (index: number, delta: number, length: number) =>
            (index + delta + length) % length;

        switch (event.key) {
            case "ArrowDown":
            case "ArrowUp": {
                const delta = event.key === "ArrowDown" ? 1 : -1;
                if (inSub) setSubHighlight(step(subHighlight, delta, subItems.length));
                else {
                    closeSubmenu();
                    setHighlight(
                        highlight < 0
                            ? delta > 0
                                ? 0
                                : entries.length - 1
                            : step(highlight, delta, entries.length),
                    );
                }
                break;
            }
            case "Home":
            case "End": {
                if (inSub) setSubHighlight(event.key === "Home" ? 0 : subItems.length - 1);
                else setHighlight(event.key === "Home" ? 0 : entries.length - 1);
                break;
            }
            case "ArrowRight":
                if (!inSub && highlight >= 0 && entries[highlight].sub)
                    openSubmenu(highlight, true);
                break;
            case "ArrowLeft":
                if (openSub >= 0) closeSubmenu();
                break;
            case "Escape":
                if (openSub >= 0) closeSubmenu();
                else onClose();
                break;
            case "Enter":
            case " ":
                if (inSub) run(subItems[subHighlight]);
                else if (highlight >= 0) activate(highlight);
                break;
            case "Tab":
                onClose();
                return;
            default: {
                if (event.key.length !== 1 || event.metaKey || event.ctrlKey || event.altKey)
                    return;
                const key = event.key.toUpperCase();
                if (hasLetters) {
                    const match = entries.find((entry) => entry.letter === key);
                    if (match) run(match.label);
                } else {
                    // The plain default: typeahead moves the highlight to the first row with that letter.
                    const index = entries.findIndex((entry) => entry.label.startsWith(key));
                    if (index >= 0) {
                        closeSubmenu();
                        setHighlight(index);
                    }
                }
            }
        }
        event.preventDefault();
    }

    const activeId =
        openSub >= 0 && subHighlight >= 0
            ? `${id}-sub-${subHighlight}`
            : highlight >= 0
              ? `${id}-${highlight}`
              : undefined;

    return (
        <>
            <div
                ref={rootRef}
                role="menu"
                tabIndex={-1}
                aria-activedescendant={activeId}
                onKeyDown={handleKeyDown}
                onPointerLeave={clearAimTimer}
                className={cn(
                    menuContentClassName,
                    isContext && contextMenuContentClassName,
                    "fixed top-(--menu-y) left-(--menu-x)",
                )}
                style={
                    {
                        "--menu-x": `${rootPosition.x}px`,
                        "--menu-y": `${rootPosition.y}px`,
                    } as CSSProperties
                }
            >
                {entries.map((entry, index) => (
                    <Fragment key={entry.label}>
                        {entry.isDestructive && (
                            <div aria-hidden="true" className={menuSeparatorClassName} />
                        )}
                        <div
                            id={`${id}-${index}`}
                            role="menuitem"
                            tabIndex={-1}
                            onKeyDown={handleKeyDown}
                            onMouseDown={(event) => event.preventDefault()}
                            aria-haspopup={entry.sub ? "menu" : undefined}
                            aria-expanded={entry.sub ? openSub === index : undefined}
                            aria-keyshortcuts={hasLetters ? entry.letter : undefined}
                            data-variant={entry.isDestructive ? "destructive" : undefined}
                            data-highlighted={highlight === index || undefined}
                            data-open={(entry.sub && openSub === index) || undefined}
                            onPointerMove={(event) => handleItemPointerMove(event, index)}
                            onClick={() =>
                                entry.sub
                                    ? openSub === index
                                        ? closeSubmenu()
                                        : openSubmenu(index)
                                    : run(entry.label)
                            }
                            className={entry.sub ? menuSubTriggerClassName : menuItemClassName}
                        >
                            <entry.Icon />
                            {entry.label}
                            {entry.sub && <ChevronRight className={menuSubTriggerIconClassName} />}
                            {hasLetters && entry.letter && (
                                <span className={menuShortcutClassName}>{entry.letter}</span>
                            )}
                        </div>
                    </Fragment>
                ))}
            </div>

            {openSub >= 0 && (
                <div
                    ref={subRef}
                    role="menu"
                    aria-label={entries[openSub].label}
                    onPointerEnter={clearAimTimer}
                    className={cn(
                        menuContentClassName,
                        menuSubContentClassName,
                        "fixed top-(--menu-y) left-(--menu-x)",
                    )}
                    style={
                        {
                            "--menu-x": `${subPosition.x}px`,
                            "--menu-y": `${subPosition.y}px`,
                        } as CSSProperties
                    }
                >
                    {entries[openSub].sub?.map((label, index) => (
                        <div
                            key={label}
                            id={`${id}-sub-${index}`}
                            role="menuitem"
                            tabIndex={-1}
                            onKeyDown={handleKeyDown}
                            onMouseDown={(event) => event.preventDefault()}
                            data-highlighted={subHighlight === index || undefined}
                            onPointerMove={() => {
                                clearAimTimer();
                                setHighlight(openSub);
                                setSubHighlight(index);
                            }}
                            onPointerLeave={() => setSubHighlight(-1)}
                            onClick={() => run(label)}
                            className={menuItemClassName}
                        >
                            {label}
                        </div>
                    ))}
                </div>
            )}

            {showsArea && area && openSub >= 0 && (
                <svg
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 z-50 size-full"
                >
                    <polygon
                        points={area.map((point) => `${point.x},${point.y}`).join(" ")}
                        className="fill-primary/10 stroke-primary/40"
                    />
                </svg>
            )}
        </>
    );
}

function MenuAimSample() {
    const [aims, setAims] = useState(true);
    const [showsArea, setShowsArea] = useState(false);
    const [hasLetters, setHasLetters] = useState(true);
    const [menu, setMenu] = useState<{ position: Point; isContext: boolean } | null>(null);
    const [status, setStatus] = useState("");
    const triggerRef = useRef<HTMLButtonElement>(null);
    const areaRef = useRef<HTMLDivElement>(null);
    const returnFocusRef = useRef<HTMLElement | null>(null);

    function openDropdown() {
        const rect = triggerRef.current?.getBoundingClientRect();
        if (!rect) return;
        returnFocusRef.current = triggerRef.current;
        setMenu({ position: { x: rect.left, y: rect.bottom + 4 }, isContext: false });
    }

    function openContext(position: Point) {
        returnFocusRef.current = areaRef.current;
        setMenu({ position, isContext: true });
    }

    function close() {
        setMenu(null);
        returnFocusRef.current?.focus({ preventScroll: true });
    }

    return (
        <SampleSection
            title="1. Dropdown and Context Menu: aim and letters"
            bet="A submenu stays open while the pointer heads diagonally toward it, and one letter runs a command while the menu is open."
        >
            <SampleStage
                controls={
                    <>
                        <SampleSwitch
                            label="Aim at submenus"
                            checked={aims}
                            onCheckedChange={setAims}
                        />
                        <SampleSwitch
                            label="Show aim area"
                            checked={showsArea}
                            onCheckedChange={setShowsArea}
                        />
                        <SampleSwitch
                            label="Letter shortcuts"
                            checked={hasLetters}
                            onCheckedChange={setHasLetters}
                        />
                    </>
                }
                status={
                    status ||
                    "Hover Move to, then cut diagonally to Later across Share. With the menu open, press R."
                }
            >
                <Button
                    ref={triggerRef}
                    variant="outline"
                    aria-haspopup="menu"
                    aria-expanded={menu !== null && !menu.isContext}
                    onClick={() => (menu && !menu.isContext ? close() : openDropdown())}
                    onKeyDown={(event) => {
                        if (event.key === "ArrowDown") {
                            event.preventDefault();
                            openDropdown();
                        }
                    }}
                >
                    Options
                    <ChevronDown data-icon="inline-end" />
                </Button>
                <div
                    ref={areaRef}
                    tabIndex={0}
                    role="button"
                    aria-haspopup="menu"
                    aria-label="Context menu area: press Shift+F10 for the menu"
                    onContextMenu={(event) => {
                        event.preventDefault();
                        openContext({ x: event.clientX, y: event.clientY });
                    }}
                    onKeyDown={(event) => {
                        if (
                            event.key === "ContextMenu" ||
                            (event.shiftKey && event.key === "F10")
                        ) {
                            event.preventDefault();
                            const rect = event.currentTarget.getBoundingClientRect();
                            openContext({
                                x: rect.left + rect.width / 2,
                                y: rect.top + rect.height / 2,
                            });
                        }
                    }}
                    className="grid h-24 w-full max-w-64 place-items-center rounded-lg border border-dashed border-input text-sm text-muted-foreground outline-ring select-none focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                    Right-click here
                </div>
            </SampleStage>

            {menu && (
                <AimMenu
                    position={menu.position}
                    isContext={menu.isContext}
                    anchorRef={menu.isContext ? areaRef : triggerRef}
                    onClose={close}
                    onRun={(label) => setStatus(`Ran "${label}".`)}
                    aims={aims}
                    showsArea={showsArea}
                    hasLetters={hasLetters}
                />
            )}
        </SampleSection>
    );
}

export default MenuAimSample;
