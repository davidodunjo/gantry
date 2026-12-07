// Hover Card's look, shared by the UI SDK and Base UI versions. Untitled UI has no hover card, so it
// is Gantry's popover surface, padding and motion at shadcn's 256px width.
import { popoverContentClassName } from "@registry/styles/popover";

export const hoverCardContentClassName = `${popoverContentClassName} w-64`;
