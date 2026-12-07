import { LogOut01, Settings01, User01, Users01 } from "@untitledui/icons";

// Shared content for the density samples, so only the spacing differs between them.
export const densityMenuItems = [
    { id: "profile", label: "View profile", shortcut: "⌘P", Icon: User01 },
    { id: "settings", label: "Settings", shortcut: "⌘S", Icon: Settings01 },
    { id: "team", label: "Team", shortcut: "⌘T", Icon: Users01 },
] as const;

export const densitySignOut = { label: "Sign out", Icon: LogOut01 } as const;

export const densitySelectOptions = [
    { id: "olivia", label: "Olivia Rhye" },
    { id: "phoenix", label: "Phoenix Baker" },
    { id: "lana", label: "Lana Steiner" },
    { id: "demi", label: "Demi Wilkinson" },
] as const;

export const densitySelectedOption = "phoenix";
