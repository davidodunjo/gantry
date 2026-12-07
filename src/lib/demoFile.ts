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

export function formatOpeningTag(tagName: string, props: readonly string[], isSelfClosing = false) {
    const ending = isSelfClosing ? " />" : ">";
    const singleLine = `<${tagName}${props.map((prop) => ` ${prop}`).join("")}${ending}`;

    if (singleLine.length <= 60) return [singleLine];

    return [`<${tagName}`, ...props.map((prop) => `${indent}${prop}`), ending.trim()];
}
