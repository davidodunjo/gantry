import { useEffect, useState } from "react";

// Reads custom properties from the root and reads them again when the theme class changes,
// so the tokens page always shows what the CSS actually defines.
function useCssVariables(names: readonly string[]) {
    const [values, setValues] = useState<Record<string, string>>({});

    useEffect(() => {
        function readValues() {
            const rootStyle = getComputedStyle(document.documentElement);
            setValues(
                Object.fromEntries(
                    names.map((name) => [name, rootStyle.getPropertyValue(`--${name}`).trim()]),
                ),
            );
        }

        readValues();
        const observer = new MutationObserver(readValues);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["class"],
        });
        return () => observer.disconnect();
    }, [names]);

    return values;
}

export default useCssVariables;
