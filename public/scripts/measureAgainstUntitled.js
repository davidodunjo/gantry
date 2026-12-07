export function measure(selector) {
    const root = typeof selector === "string" ? document.querySelector(selector) : selector;
    if (!root) return JSON.stringify({ error: `Nothing matches ${selector}` });

    const read = (element) => {
        const style = getComputedStyle(element);
        const box = element.getBoundingClientRect();
        const sides = (property) =>
            ["top", "right", "bottom", "left"]
                .map((side) => style.getPropertyValue(property.replace("*", side)))
                .join(" ");

        return {
            tag: element.tagName.toLowerCase(),
            slot: element.getAttribute("data-slot") ?? undefined,
            height: Math.round(box.height * 100) / 100,
            width: Math.round(box.width * 100) / 100,
            padding: sides("padding-*"),
            gap: style.gap,
            radius: style.borderRadius,
            border: `${sides("border-*-width")} ${style.borderTopColor}`,
            outline: `${style.outlineWidth} ${style.outlineStyle} ${style.outlineColor} ${style.outlineOffset}`,
            boxShadow: style.boxShadow,
            background: style.backgroundColor,
            color: style.color,
            font: `${style.fontSize}/${style.lineHeight} ${style.fontWeight}`,
        };
    };

    return JSON.stringify({ ...read(root), children: [...root.children].map(read) }, null, 2);
}
