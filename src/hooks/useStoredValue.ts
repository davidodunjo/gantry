import { useSyncExternalStore } from "react";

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
        return null;
    }
}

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
        } catch {}

        window.dispatchEvent(new Event(storedValueChangeEvent));
    }

    return [value, setValue] as const;
}
