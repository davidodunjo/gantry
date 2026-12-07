import { useSyncExternalStore } from "react";

// Fired on this tab when a stored value changes; the browser's `storage` event covers other tabs.
const storedValueChangeEvent = "gantry-stored-value-change";

function subscribe(onChange: () => void) {
    window.addEventListener("storage", onChange);
    window.addEventListener(storedValueChangeEvent, onChange);

    return () => {
        window.removeEventListener("storage", onChange);
        window.removeEventListener(storedValueChangeEvent, onChange);
    };
}

function readStoredValue(key: string) {
    try {
        return localStorage.getItem(key);
    } catch {
        // Storage is blocked in some private windows. Treat it as empty.
        return null;
    }
}

// A localStorage value that renders as null on the server and the first client paint,
// so hydration always matches, then updates to the stored value.
export function useStoredValue(key: string) {
    const value = useSyncExternalStore(
        subscribe,
        () => readStoredValue(key),
        () => null,
    );

    function setValue(nextValue: string | null) {
        try {
            if (nextValue === null) localStorage.removeItem(key);
            else localStorage.setItem(key, nextValue);
        } catch {
            // Storage is blocked. The value still applies until reload.
        }

        window.dispatchEvent(new Event(storedValueChangeEvent));
    }

    return [value, setValue] as const;
}
