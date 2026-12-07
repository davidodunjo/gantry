// Builds the complete demo file a component page shows in its code view, as shadcn's docs do:
// imports, then an exported function that returns the JSX.
type DemoFile = {
    imports: readonly string[];
    functionName: string;
    jsxLines: readonly string[];
};

const indent = "    ";

export function buildDemoFile({ imports, functionName, jsxLines }: DemoFile) {
    return [
        ...imports,
        "",
        `export function ${functionName}() {`,
        `${indent}return (`,
        ...jsxLines.map((line) => `${indent}${indent}${line}`),
        `${indent});`,
        "}",
    ].join("\n");
}

// Puts each prop on its own line once a tag passes 60 characters, so the code view never scrolls sideways.
export function formatOpeningTag(tagName: string, props: readonly string[], isSelfClosing = false) {
    const ending = isSelfClosing ? " />" : ">";
    const singleLine = `<${tagName}${props.map((prop) => ` ${prop}`).join("")}${ending}`;

    if (singleLine.length <= 60) return [singleLine];

    return [`<${tagName}`, ...props.map((prop) => `${indent}${prop}`), ending.trim()];
}
