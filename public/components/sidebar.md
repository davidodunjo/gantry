---
title: Sidebar
description: Holds an app's navigation down one side. A shadcn-compatible Sidebar with the Untitled UI look.
base: base
component: true
---

# Sidebar

Holds an app's navigation down one side. Gantry's Sidebar keeps shadcn's twenty-three parts and `useSidebar`, and takes Untitled UI's sidebar navigation: a 280px card surface, 36px rows with 20px icons, and `bg-secondary` on the current page.

## Quick reference

```tsx
import { HomeLine } from "@untitledui/icons";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";

<SidebarProvider>
    <Sidebar collapsible="icon">
        <SidebarContent>
            <SidebarGroup>
                <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                <SidebarGroupContent>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton isActive tooltip="Home">
                                <HomeLine />
                                <span>Home</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>
        </SidebarContent>
    </Sidebar>
    <SidebarInset>
        <SidebarTrigger />
    </SidebarInset>
</SidebarProvider>;
```

- Below 768px the sidebar opens in Gantry's Sheet, closed until `SidebarTrigger` opens it.
- `collapsible="icon"` shrinks it to a 52px rail of icons with tooltips. `offcanvas` slides it away.
- Ctrl+B or Cmd+B toggles it. The open state is saved in the `sidebar_state` cookie.

## Installation

### Command

```bash
bunx shadcn@latest add @gantry/sidebar
```

The `@gantry` name needs this entry in `components.json`, once per project:

```json
"registries": { "@gantry": "https://gantry.ronaodunjo.workers.dev/r/{name}.json" }
```

Without it, install from the URL:

```bash
bunx shadcn@latest add https://gantry.ronaodunjo.workers.dev/r/sidebar.json
```

The command also installs the `theme` item, which adds Gantry's tokens, Inter Tight and base styles to your CSS. For the mono font, Obel Mono, put this on the first line of that CSS file, above `@import "tailwindcss"`:

```css
@import url("https://gantry.ronaodunjo.workers.dev/fonts/obel-mono/obel-mono.css");
```

### Manual

1. Install the dependencies.

```bash
bun add @base-ui/react class-variance-authority cn @untitledui/icons
```

2. Add the design tokens in the [Required tokens](#required-tokens) section to your global CSS.

3. Add Gantry's Button, Input, Separator, Sheet, Skeleton and Tooltip, which the sidebar renders.

4. Save the source in the [Source](#source) section as `components/ui/sidebar.tsx`.

5. Update the import paths to match your project.

## Usage

### Inside a box

The sidebar is fixed to the viewport. To hold it inside a container, as the playground does, make the provider relative and the sidebar absolute.

```tsx
<SidebarProvider className="relative h-80 min-h-0 overflow-hidden">
    <Sidebar className="absolute h-full">...</Sidebar>
    <SidebarInset>...</SidebarInset>
</SidebarProvider>
```

### Sub-menu

```tsx
<SidebarMenuItem>
    <SidebarMenuButton>
        <Folder />
        <span>Projects</span>
    </SidebarMenuButton>
    <SidebarMenuSub>
        <SidebarMenuSubItem>
            <SidebarMenuSubButton href="/projects/gantry">Gantry</SidebarMenuSubButton>
        </SidebarMenuSubItem>
    </SidebarMenuSub>
</SidebarMenuItem>
```

## API reference

### SidebarProvider

| Prop           | Type                      | Default | Description                            |
| -------------- | ------------------------- | ------- | -------------------------------------- |
| `defaultOpen`  | `boolean`                 | `true`  | Starting state when uncontrolled.      |
| `open`         | `boolean`                 | none    | Controlled state.                      |
| `onOpenChange` | `(open: boolean) => void` | none    | Called when the desktop state changes. |

### Sidebar

| Prop          | Type                                 | Default       | Description                        |
| ------------- | ------------------------------------ | ------------- | ---------------------------------- |
| `side`        | `"left" \| "right"`                  | `"left"`      | Edge it sits on.                   |
| `variant`     | `"sidebar" \| "floating" \| "inset"` | `"sidebar"`   | Edge, floating card or inset page. |
| `collapsible` | `"offcanvas" \| "icon" \| "none"`    | `"offcanvas"` | How it collapses.                  |

### SidebarMenuButton

| Prop       | Type                             | Default     | Description                                  |
| ---------- | -------------------------------- | ----------- | -------------------------------------------- |
| `isActive` | `boolean`                        | `false`     | Marks the current page with `bg-secondary`.  |
| `variant`  | `"default" \| "outline"`         | `"default"` | `outline` adds a card and ring.              |
| `size`     | `"default" \| "lg"`              | `"default"` | 36px or 48px tall.                           |
| `tooltip`  | `string \| TooltipContent props` | none        | Shown on hover while collapsed to icons.     |
| `render`   | `ReactElement \| function`       | none        | Replaces the `<button>`, such as with `<a>`. |

### useSidebar

Returns `state`, `open`, `setOpen`, `openMobile`, `setOpenMobile`, `isMobile` and `toggleSidebar`. It throws outside `SidebarProvider`.

### Other parts

`SidebarHeader`, `SidebarFooter`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarGroupAction`, `SidebarGroupContent`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuAction` (`showOnHover`), `SidebarMenuBadge`, `SidebarMenuSkeleton` (`showIcon`), `SidebarMenuSub`, `SidebarMenuSubItem`, `SidebarMenuSubButton` (`isActive`), `SidebarSeparator`, `SidebarInput`, `SidebarInset`, `SidebarRail` and `SidebarTrigger` each accept their native element's attributes.

### Attributes

| Attribute                   | Set on        | Effect                                   |
| --------------------------- | ------------- | ---------------------------------------- |
| `data-state`                | Sidebar       | `expanded` or `collapsed`.               |
| `data-collapsible`          | Sidebar       | The `collapsible` value while collapsed. |
| `data-variant`, `data-side` | Sidebar       | Set automatically.                       |
| `data-active`               | Menu buttons  | Present when `isActive`.                 |
| `data-mobile`               | Sheet content | Present below 768px.                     |

## Variants

| Variant    | Look                                                         |
| ---------- | ------------------------------------------------------------ |
| `sidebar`  | Full height with an `border-sidebar-border` edge.            |
| `floating` | An 8px-inset card with 12px corners, a ring and `shadow-xs`. |
| `inset`    | The page content becomes a card beside the sidebar.          |

## Sizes

The sidebar is 280px wide, 288px in the mobile sheet, and 52px collapsed to icons. Rows are 36px with 8px padding, 6px corners, 20px icons and 8px gaps, as Untitled's nav items. Sub-rows are 32px with 16px icons.

## Anatomy

```text
SidebarProvider
├── Sidebar
│   ├── SidebarHeader
│   ├── SidebarContent
│   │   └── SidebarGroup
│   │       ├── SidebarGroupLabel
│   │       ├── SidebarGroupAction
│   │       └── SidebarGroupContent
│   │           └── SidebarMenu
│   │               └── SidebarMenuItem
│   │                   ├── SidebarMenuButton
│   │                   ├── SidebarMenuAction
│   │                   ├── SidebarMenuBadge
│   │                   └── SidebarMenuSub > SidebarMenuSubItem > SidebarMenuSubButton
│   ├── SidebarFooter
│   └── SidebarRail
└── SidebarInset
    └── SidebarTrigger
```

## States

| State    | Look                                                                                     |
| -------- | ---------------------------------------------------------------------------------------- |
| Collapse | Width eases over 300ms on `cubic-bezier(0.22, 1, 0.36, 1)`; instant with reduced motion. |
| Hover    | Rows take `bg-accent` and full-strength text over 100ms.                                 |
| Current  | `bg-secondary`, full-strength text, icon at 55%.                                         |
| Focus    | 2px `outline-ring`, offset 2px.                                                          |

## Required tokens

```css
@theme inline {
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-muted-foreground: var(--muted-foreground);
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-accent: var(--accent);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-destructive: var(--destructive);
    --color-sidebar: var(--sidebar);
    --color-sidebar-foreground: var(--sidebar-foreground);
    --color-sidebar-border: var(--sidebar-border);
    --shadow-skeuomorphic: inset 0 -2px 0 rgb(0 0 0 / 0.05), 0 1px 2px rgb(0 0 0 / 0.05);
}

:root {
    --background: #f5f5f5;
    --foreground: #171717;
    --muted-foreground: #171717b0;
    --card: #fbfbfb;
    --card-foreground: var(--foreground);
    --primary: var(--foreground);
    --primary-foreground: var(--background);
    --secondary: #1717170d;
    --accent: #1717170d;
    --border: #1717171f;
    --input: color-mix(in srgb, var(--foreground) 18%, transparent);
    --ring: var(--muted-foreground);
    --destructive: oklch(0.577 0.245 27.325);
    --sidebar: var(--card);
    --sidebar-foreground: var(--foreground);
    --sidebar-border: var(--border);
}

.dark {
    --background: #111111;
    --foreground: #ececec;
    --muted-foreground: #ecececa8;
    --card: #1a1a1a;
    --secondary: #ececec12;
    --accent: #ececec12;
    --border: #ececec24;
    --destructive: oklch(0.704 0.191 22.216);
}
```

## Differences from shadcn

| Topic       | shadcn                          | Gantry                                                         |
| ----------- | ------------------------------- | -------------------------------------------------------------- |
| Width       | 256px, 48px collapsed           | 280px, 52px collapsed, as Untitled                             |
| Rows        | 32px, 16px icons                | 36px, 20px icons in `text-foreground/40`, `font-medium` labels |
| Sizes       | `sm`, `default` and `lg`        | `default` and `lg`; `sm` never exists in Gantry                |
| Sub buttons | `size` of `sm` or `md`          | One 32px size                                                  |
| Surface     | `bg-sidebar` on the page colour | `bg-sidebar` set to `--card`, as Untitled's white sidebar      |
| Collapse    | 200ms linear                    | 300ms ease-out                                                 |
| Icons       | `lucide-react`                  | `@untitledui/icons`                                            |

## Rules

- Do give every `SidebarMenuButton` a `tooltip` when the sidebar collapses to icons.
- Do wrap each label in a `<span>` so it truncates.
- Do not put more than one `SidebarProvider` around the same sidebar.

## Source

`components/ui/sidebar.tsx`

```tsx
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { LayoutLeft } from "@untitledui/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import {
    type ComponentProps,
    type CSSProperties,
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    useSyncExternalStore,
} from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const SIDEBAR_COOKIE_NAME = "sidebar_state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = "17.5rem";
const SIDEBAR_WIDTH_MOBILE = "18rem";
const SIDEBAR_WIDTH_ICON = "3.25rem";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";
const mobileQuery = "(max-width: 767px)";

type SidebarContextProps = {
    state: "expanded" | "collapsed";
    open: boolean;
    setOpen: (open: boolean) => void;
    openMobile: boolean;
    setOpenMobile: (open: boolean) => void;
    isMobile: boolean;
    toggleSidebar: () => void;
};

const SidebarContext = createContext<SidebarContextProps | null>(null);

function useSidebar() {
    const context = useContext(SidebarContext);

    if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");

    return context;
}

function SidebarProvider({
    defaultOpen = true,
    open: openProp,
    onOpenChange: setOpenProp,
    className,
    style,
    children,
    ...props
}: ComponentProps<"div"> & {
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}) {
    const isMobile = useSyncExternalStore(
        (onChange) => {
            const mediaQuery = window.matchMedia(mobileQuery);
            mediaQuery.addEventListener("change", onChange);
            return () => mediaQuery.removeEventListener("change", onChange);
        },
        () => window.matchMedia(mobileQuery).matches,
    );
    const [openMobile, setOpenMobile] = useState(false);
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
    const open = openProp ?? uncontrolledOpen;
    const state = open ? "expanded" : "collapsed";

    const setOpen = useCallback(
        (value: boolean | ((value: boolean) => boolean)) => {
            const openState = typeof value === "function" ? value(open) : value;

            if (setOpenProp) setOpenProp(openState);
            else setUncontrolledOpen(openState);

            document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
        },
        [setOpenProp, open],
    );

    const toggleSidebar = useCallback(
        () => (isMobile ? setOpenMobile((isOpen) => !isOpen) : setOpen((isOpen) => !isOpen)),
        [isMobile, setOpen],
    );

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key !== SIDEBAR_KEYBOARD_SHORTCUT || !(event.metaKey || event.ctrlKey))
                return;

            event.preventDefault();
            toggleSidebar();
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [toggleSidebar]);

    const contextValue = useMemo<SidebarContextProps>(
        () => ({ state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar }),
        [state, open, setOpen, isMobile, openMobile, toggleSidebar],
    );

    return (
        <SidebarContext.Provider value={contextValue}>
            <div
                data-slot="sidebar-wrapper"
                style={
                    {
                        "--sidebar-width": SIDEBAR_WIDTH,
                        "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
                        ...style,
                    } as CSSProperties
                }
                className={cn(
                    "group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-background",
                    className,
                )}
                {...props}
            >
                {children}
            </div>
        </SidebarContext.Provider>
    );
}

function Sidebar({
    side = "left",
    variant = "sidebar",
    collapsible = "offcanvas",
    className,
    children,
    dir,
    ...props
}: ComponentProps<"div"> & {
    side?: "left" | "right";
    variant?: "sidebar" | "floating" | "inset";
    collapsible?: "offcanvas" | "icon" | "none";
}) {
    const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
    const isInset = variant === "floating" || variant === "inset";

    if (collapsible === "none") {
        return (
            <div
                data-slot="sidebar"
                className={cn(
                    "flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground",
                    className,
                )}
                {...props}
            >
                {children}
            </div>
        );
    }

    if (isMobile) {
        return (
            <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
                <SheetContent
                    dir={dir}
                    data-sidebar="sidebar"
                    data-slot="sidebar"
                    data-mobile="true"
                    showCloseButton={false}
                    className="bg-sidebar p-0 text-sidebar-foreground data-[side=left]:w-(--sidebar-width) data-[side=right]:w-(--sidebar-width)"
                    style={{ "--sidebar-width": SIDEBAR_WIDTH_MOBILE } as CSSProperties}
                    side={side}
                >
                    <SheetHeader className="sr-only">
                        <SheetTitle>Sidebar</SheetTitle>
                        <SheetDescription>Displays the mobile sidebar.</SheetDescription>
                    </SheetHeader>
                    <div className="flex size-full flex-col">{children}</div>
                </SheetContent>
            </Sheet>
        );
    }

    return (
        <div
            className="group peer hidden text-sidebar-foreground md:block"
            data-state={state}
            data-collapsible={state === "collapsed" ? collapsible : ""}
            data-variant={variant}
            data-side={side}
            data-slot="sidebar"
        >
            <div
                data-slot="sidebar-gap"
                className={cn(
                    "relative w-(--sidebar-width) bg-transparent transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[collapsible=offcanvas]:w-0 group-data-[side=right]:rotate-180 motion-reduce:transition-none",
                    isInset
                        ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
                        : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)",
                )}
            />
            <div
                data-slot="sidebar-container"
                data-side={side}
                className={cn(
                    "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)] motion-reduce:transition-none md:flex",
                    isInset
                        ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
                        : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-e group-data-[side=left]:border-sidebar-border group-data-[side=right]:border-s group-data-[side=right]:border-sidebar-border",
                    className,
                )}
                {...props}
            >
                <div
                    data-sidebar="sidebar"
                    data-slot="sidebar-inner"
                    className="flex size-full flex-col bg-sidebar group-data-[variant=floating]:rounded-xl group-data-[variant=floating]:shadow-xs group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-sidebar-border group-data-[variant=floating]:ring-inset"
                >
                    {children}
                </div>
            </div>
        </div>
    );
}

function SidebarTrigger({ className, onClick, ...props }: ComponentProps<typeof Button>) {
    const { toggleSidebar } = useSidebar();

    return (
        <Button
            data-sidebar="trigger"
            data-slot="sidebar-trigger"
            variant="ghost"
            size="icon-xs"
            className={className}
            onClick={(event) => {
                onClick?.(event);
                toggleSidebar();
            }}
            {...props}
        >
            <LayoutLeft className="rtl:-scale-x-100" />
            <span className="sr-only">Toggle Sidebar</span>
        </Button>
    );
}

function SidebarRail({ className, ...props }: ComponentProps<"button">) {
    const { toggleSidebar } = useSidebar();

    return (
        <button
            data-sidebar="rail"
            data-slot="sidebar-rail"
            aria-label="Toggle Sidebar"
            tabIndex={-1}
            onClick={toggleSidebar}
            title="Toggle Sidebar"
            className={cn(
                "absolute inset-y-0 z-20 hidden w-4 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:start-1/2 after:w-[2px] hover:after:bg-sidebar-border sm:flex ltr:-translate-x-1/2 rtl:-translate-x-1/2",
                "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
                "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
                "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full hover:group-data-[collapsible=offcanvas]:bg-sidebar",
                "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
                "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
                className,
            )}
            {...props}
        />
    );
}

function SidebarInset({ className, ...props }: ComponentProps<"main">) {
    return (
        <main
            data-slot="sidebar-inset"
            className={cn(
                "relative flex w-full flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ms-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:bg-card md:peer-data-[variant=inset]:shadow-xs md:peer-data-[variant=inset]:ring-1 md:peer-data-[variant=inset]:ring-border md:peer-data-[variant=inset]:ring-inset md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ms-2",
                className,
            )}
            {...props}
        />
    );
}

function SidebarInput({ className, ...props }: ComponentProps<typeof Input>) {
    return (
        <Input
            data-slot="sidebar-input"
            data-sidebar="input"
            className={cn("w-full", className)}
            {...props}
        />
    );
}

function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-header"
            data-sidebar="header"
            className={cn("flex flex-col gap-2 p-2", className)}
            {...props}
        />
    );
}

function SidebarFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-footer"
            data-sidebar="footer"
            className={cn("flex flex-col gap-2 p-2", className)}
            {...props}
        />
    );
}

function SidebarSeparator({ className, ...props }: ComponentProps<typeof Separator>) {
    return (
        <Separator
            data-slot="sidebar-separator"
            data-sidebar="separator"
            className={cn("mx-2 w-auto bg-sidebar-border", className)}
            {...props}
        />
    );
}

function SidebarContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-content"
            data-sidebar="content"
            className={cn(
                "no-scrollbar flex min-h-0 flex-1 flex-col overflow-auto group-data-[collapsible=icon]:overflow-hidden",
                className,
            )}
            {...props}
        />
    );
}

function SidebarGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-group"
            data-sidebar="group"
            className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
            {...props}
        />
    );
}

function SidebarGroupLabel({
    className,
    render,
    ...props
}: useRender.ComponentProps<"div"> & ComponentProps<"div">) {
    return useRender({
        defaultTagName: "div",
        props: mergeProps<"div">(
            {
                className: cn(
                    "flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-muted-foreground outline-hidden transition-[margin,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&>svg]:size-4 [&>svg]:shrink-0",
                    className,
                ),
            },
            props,
        ),
        render,
        state: { slot: "sidebar-group-label", sidebar: "group-label" },
    });
}

function SidebarGroupAction({
    className,
    render,
    ...props
}: useRender.ComponentProps<"button"> & ComponentProps<"button">) {
    return useRender({
        defaultTagName: "button",
        props: mergeProps<"button">(
            {
                className: cn(
                    "absolute end-3 top-3.5 flex aspect-square w-5 cursor-pointer items-center justify-center rounded-md p-0 text-foreground/40 outline-hidden transition-colors duration-100 ease-linear group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 hover:bg-accent hover:text-foreground/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
                    className,
                ),
            },
            props,
        ),
        render,
        state: { slot: "sidebar-group-action", sidebar: "group-action" },
    });
}

function SidebarGroupContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-group-content"
            data-sidebar="group-content"
            className={cn("w-full text-sm", className)}
            {...props}
        />
    );
}

function SidebarMenu({ className, ...props }: ComponentProps<"ul">) {
    return (
        <ul
            data-slot="sidebar-menu"
            data-sidebar="menu"
            className={cn("flex w-full min-w-0 flex-col gap-px", className)}
            {...props}
        />
    );
}

function SidebarMenuItem({ className, ...props }: ComponentProps<"li">) {
    return (
        <li
            data-slot="sidebar-menu-item"
            data-sidebar="menu-item"
            className={cn("group/menu-item relative", className)}
            {...props}
        />
    );
}

const sidebarMenuButtonVariants = cva(
    "peer/menu-button group/menu-button flex w-full cursor-pointer items-center gap-2 overflow-hidden rounded-md p-2 text-start text-sm font-medium text-foreground/80 outline-hidden transition-[background-color,color,width,height,padding] duration-100 ease-linear group-has-data-[sidebar=menu-action]/menu-item:pe-8 group-data-[collapsible=icon]:size-9! group-data-[collapsible=icon]:p-2! hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-open:hover:bg-accent data-active:bg-secondary data-active:text-foreground [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-foreground/40 [&_svg]:transition-colors [&_svg]:duration-100 [&_svg]:ease-linear hover:[&_svg]:text-foreground/55 data-active:[&_svg]:text-foreground/55 [&>span:last-child]:truncate",
    {
        variants: {
            variant: {
                default: "",
                outline:
                    "bg-card shadow-xs ring-1 ring-border ring-inset hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)]",
            },
            size: {
                default: "h-9",
                lg: "h-12 group-data-[collapsible=icon]:p-0!",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

function SidebarMenuButton({
    render,
    isActive = false,
    variant = "default",
    size = "default",
    tooltip,
    className,
    ...props
}: useRender.ComponentProps<"button"> &
    ComponentProps<"button"> & {
        isActive?: boolean;
        tooltip?: string | ComponentProps<typeof TooltipContent>;
    } & VariantProps<typeof sidebarMenuButtonVariants>) {
    const { isMobile, state } = useSidebar();
    const menuButton = useRender({
        defaultTagName: "button",
        props: mergeProps<"button">(
            { className: cn(sidebarMenuButtonVariants({ variant, size }), className) },
            props,
        ),
        render: tooltip ? <TooltipTrigger render={render} /> : render,
        state: { slot: "sidebar-menu-button", sidebar: "menu-button", size, active: isActive },
    });

    if (!tooltip) return menuButton;

    const tooltipProps = typeof tooltip === "string" ? { children: tooltip } : tooltip;

    return (
        <Tooltip>
            {menuButton}
            <TooltipContent
                side="right"
                align="center"
                hidden={state !== "collapsed" || isMobile}
                {...tooltipProps}
            />
        </Tooltip>
    );
}

function SidebarMenuAction({
    className,
    render,
    showOnHover = false,
    ...props
}: useRender.ComponentProps<"button"> & ComponentProps<"button"> & { showOnHover?: boolean }) {
    return useRender({
        defaultTagName: "button",
        props: mergeProps<"button">(
            {
                className: cn(
                    "absolute end-1.5 top-2 flex aspect-square w-5 cursor-pointer items-center justify-center rounded-md p-0 text-foreground/40 outline-hidden transition-[color,background-color,opacity] duration-100 ease-linear group-data-[collapsible=icon]:hidden peer-data-[size=lg]/menu-button:top-3.5 after:absolute after:-inset-2 hover:bg-accent hover:text-foreground/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
                    showOnHover &&
                        "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 aria-expanded:opacity-100 md:opacity-0",
                    className,
                ),
            },
            props,
        ),
        render,
        state: { slot: "sidebar-menu-action", sidebar: "menu-action" },
    });
}

function SidebarMenuBadge({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-menu-badge"
            data-sidebar="menu-badge"
            className={cn(
                "pointer-events-none absolute end-2 top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-2 text-xs font-medium text-foreground/80 tabular-nums ring-1 ring-border select-none ring-inset group-data-[collapsible=icon]:hidden peer-data-[size=lg]/menu-button:top-3.5",
                className,
            )}
            {...props}
        />
    );
}

function SidebarMenuSkeleton({
    className,
    showIcon = false,
    ...props
}: ComponentProps<"div"> & { showIcon?: boolean }) {
    const [width] = useState(() => `${Math.floor(Math.random() * 40) + 50}%`);

    return (
        <div
            data-slot="sidebar-menu-skeleton"
            data-sidebar="menu-skeleton"
            className={cn("flex h-9 items-center gap-2 rounded-md px-2", className)}
            {...props}
        >
            {showIcon && (
                <Skeleton className="size-5 rounded-md" data-sidebar="menu-skeleton-icon" />
            )}
            <Skeleton
                className="h-4 max-w-(--skeleton-width) flex-1"
                data-sidebar="menu-skeleton-text"
                style={{ "--skeleton-width": width } as CSSProperties}
            />
        </div>
    );
}

function SidebarMenuSub({ className, ...props }: ComponentProps<"ul">) {
    return (
        <ul
            data-slot="sidebar-menu-sub"
            data-sidebar="menu-sub"
            className={cn(
                "ms-[1.125rem] flex min-w-0 translate-x-px flex-col gap-px border-s border-sidebar-border py-0.5 ps-2.5 pe-0 group-data-[collapsible=icon]:hidden",
                className,
            )}
            {...props}
        />
    );
}

function SidebarMenuSubItem({ className, ...props }: ComponentProps<"li">) {
    return (
        <li
            data-slot="sidebar-menu-sub-item"
            data-sidebar="menu-sub-item"
            className={cn("group/menu-sub-item relative", className)}
            {...props}
        />
    );
}

function SidebarMenuSubButton({
    render,
    isActive = false,
    className,
    ...props
}: useRender.ComponentProps<"a"> & ComponentProps<"a"> & { isActive?: boolean }) {
    return useRender({
        defaultTagName: "a",
        props: mergeProps<"a">(
            {
                className: cn(
                    "flex h-8 min-w-0 -translate-x-px cursor-pointer items-center gap-2 overflow-hidden rounded-md px-2 text-sm font-normal text-muted-foreground outline-hidden transition-colors duration-100 ease-linear group-data-[collapsible=icon]:hidden hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:bg-secondary data-active:text-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-foreground/40",
                    className,
                ),
            },
            props,
        ),
        render,
        state: { slot: "sidebar-menu-sub-button", sidebar: "menu-sub-button", active: isActive },
    });
}

export {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInput,
    SidebarInset,
    SidebarMenu,
    SidebarMenuAction,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSkeleton,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarProvider,
    SidebarRail,
    SidebarSeparator,
    SidebarTrigger,
    useSidebar,
};
```

## Links

- Interactive page: `/components/sidebar`
- shadcn Sidebar: https://ui.shadcn.com/docs/components/base/sidebar
