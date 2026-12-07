import { useState } from "react";

type PlaygroundOption<Value extends string> = {
    options: readonly Value[];
    initial: NoInfer<Value>;
    restage?: boolean;
};

type PlaygroundOptions<Values extends Record<string, string>> = {
    [Name in keyof Values]: PlaygroundOption<Values[Name]>;
};

export function usePlayground<const Values extends Record<string, string>>(
    options: PlaygroundOptions<Values>,
) {
    const [values, setValues] = useState(
        () =>
            Object.fromEntries(
                Object.entries(options).map(([name, option]) => [name, option.initial]),
            ) as Values,
    );

    function setValue<Name extends keyof Values>(name: Name, value: Values[Name]) {
        setValues((previous) => ({ ...previous, [name]: value }));
    }

    return { options, values, setValue };
}

export type Playground = {
    options: Record<string, PlaygroundOption<string>>;
    values: Record<string, string>;
    setValue(name: string, value: string): void;
};
