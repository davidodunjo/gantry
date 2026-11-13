// Run in the browser on the dev server, one viewport width at a time:
//   (await import("/scripts/browserAudit.js?v=1")).auditPages({ only: ["Alert"], popups: true })
// Walks the sidebar links client-side and reports only what is wrong. It avoids timers, so
// it still runs at full speed in a hidden browser tab.

const popupSelector = [
    "dialog",
    "alert-dialog",
    "sheet",
    "popover",
    "tooltip",
    "dropdown-menu",
    "select",
    "combobox",
    "hover-card",
    "context-menu",
    "menubar",
    "drawer-popup",
    "navigation-menu-popup",
    "toast",
]
    .map((name) =>
        name.endsWith("-popup") || name === "toast"
            ? `[data-slot="${name}"]`
            : `[data-slot="${name}-content"]`,
    )
    .join(",");

const clickableSelector =
    'button:not(:disabled), a[href], [role="switch"], [role="checkbox"], [role="radio"], [role="tab"], [role="combobox"], input:not(:disabled), textarea:not(:disabled)';

function yieldToBrowser() {
    return new Promise((resolve) => {
        const channel = new MessageChannel();
        channel.port1.onmessage = resolve;
        channel.port2.postMessage(0);
    });
}

async function waitUntil(condition, milliseconds = 8000) {
    const deadline = Date.now() + milliseconds;

    while (Date.now() < deadline) {
        if (condition()) return true;
        await yieldToBrowser();
    }

    return false;
}

function hasPageOverflow() {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
}

function findUnclickableElements() {
    const blocked = [];

    for (const element of document.querySelectorAll(`main ${clickableSelector}`)) {
        if (element.closest("[aria-hidden='true']")) continue;
        if (
            element.getClientRects().length === 0 ||
            getComputedStyle(element).visibility === "hidden" ||
            getComputedStyle(element).pointerEvents === "none"
        )
            continue;

        element.scrollIntoView({ block: "center", inline: "center" });
        const rect = element.getBoundingClientRect();
        const hitElement = document.elementFromPoint(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
        );

        if (!hitElement || (!element.contains(hitElement) && !hitElement.contains(element))) {
            blocked.push(
                `${element.tagName} "${(element.getAttribute("aria-label") ?? element.textContent ?? "").slice(0, 24)}" hit ${hitElement?.tagName}.${String(hitElement?.className).slice(0, 40)}`,
            );
        }
    }

    window.scrollTo(0, 0);
    return blocked;
}

async function clickControls(problems) {
    const controlNames = [...document.querySelectorAll('main [role="group"][aria-label]')]
        .map((group) => group.getAttribute("aria-label"))
        .filter(
            (name) =>
                name !== "View" &&
                document.querySelector(`[aria-label="${name}"] > div > button[aria-pressed]`),
        );

    for (const controlName of controlNames) {
        const optionCount = document.querySelectorAll(
            `[aria-label="${controlName}"] > div > button`,
        ).length;

        for (let optionIndex = 0; optionIndex < optionCount; optionIndex++) {
            const option = document.querySelectorAll(
                `[aria-label="${controlName}"] > div > button`,
            )[optionIndex];
            if (!option) break;

            const optionName = `${controlName}/${option.textContent}`;
            option.click();
            await waitUntil(
                () =>
                    document
                        .querySelectorAll(`[aria-label="${controlName}"] > div > button`)
                        [optionIndex]?.getAttribute("aria-pressed") === "true",
                800,
            );

            if (
                document
                    .querySelectorAll(`[aria-label="${controlName}"] > div > button`)
                    [optionIndex]?.getAttribute("aria-pressed") === "false"
            )
                problems.push(`${optionName} not pressed`);
            if (hasPageOverflow()) problems.push(`page overflow at ${optionName}`);
            if (document.querySelectorAll(popupSelector).length > 0)
                problems.push(`popup open after ${optionName}`);

            if (!document.querySelector('[aria-label="View"]')) {
                problems.push(
                    `page crashed at ${optionName}: ${document.querySelector("main")?.textContent.slice(0, 80)}`,
                );
                return;
            }

            document.querySelector('[aria-label="View"] button:last-child').click();
            await waitUntil(
                () => document.querySelector("main pre:not([data-slot])")?.textContent.trim(),
                800,
            );
            const code = document.querySelector("main pre:not([data-slot])");
            if (!code?.textContent.trim()) problems.push(`empty code at ${optionName}`);
            if (code && code.getBoundingClientRect().right > innerWidth + 1)
                problems.push(`code past viewport at ${optionName}`);
            if (hasPageOverflow()) problems.push(`code overflow at ${optionName}`);
            document.querySelector('[aria-label="View"] button:first-child').click();
            await yieldToBrowser();
        }

        document.querySelector(`[aria-label="${controlName}"] > div > button`)?.click();
        await yieldToBrowser();
    }
}

const popupTriggerSelector = [
    "dialog",
    "alert-dialog",
    "sheet",
    "popover",
    "dropdown-menu",
    "select",
    "drawer",
    "menubar",
    "navigation-menu",
]
    .map((name) => `main [data-slot="${name}-trigger"]:not(:disabled):not([data-disabled])`)
    .join(",");

async function checkPopupsFit(problems) {
    const triggerCount = document.querySelectorAll(popupTriggerSelector).length;

    for (let triggerIndex = 0; triggerIndex < triggerCount; triggerIndex++) {
        const trigger = document.querySelectorAll(popupTriggerSelector)[triggerIndex];
        const triggerName = `${trigger.dataset.slot} "${trigger.textContent.slice(0, 20)}"`;
        trigger.scrollIntoView({ block: "center" });
        trigger.click();

        if (!(await waitUntil(() => document.querySelector(popupSelector), 1500))) {
            problems.push(`${triggerName} did not open`);
            continue;
        }

        for (let frame = 0; frame < 6; frame++) await yieldToBrowser();
        const popup = document.querySelector(popupSelector);
        const popupRect = popup.getBoundingClientRect();
        if (
            ["sheet-content", "drawer-popup"].includes(popup.dataset.slot)
                ? popup.offsetWidth > innerWidth
                : popupRect.left < -1 || popupRect.right > innerWidth + 1
        )
            problems.push(
                `${triggerName} wider than screen ${Math.round(popupRect.left)}..${Math.round(popupRect.right)}`,
            );

        document.activeElement?.dispatchEvent(
            new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
        );
        const isClosing = () =>
            !document.querySelector(popupSelector) ||
            document
                .querySelector(`${popupSelector}`)
                ?.matches("[data-closed], [data-ending-style]");
        await waitUntil(isClosing, 1500);
        if (!isClosing()) problems.push(`${triggerName} did not close on Escape`);
        await waitUntil(() => !document.querySelector(popupSelector), 2500);
    }
}

export async function auditPages({
    start = 0,
    count = 100,
    only,
    clickAll = true,
    popups = false,
} = {}) {
    const asideLinks = [...document.querySelectorAll("aside a[href]")];
    const pageLinks = only
        ? asideLinks.filter((link) => only.includes(link.textContent))
        : asideLinks.slice(start, start + count);
    const failing = {};

    for (const pageLink of pageLinks) {
        const path = pageLink.getAttribute("href");
        pageLink.click();
        await waitUntil(
            () =>
                location.pathname === path &&
                (path === "/installation" ||
                    document.querySelector("main h1")?.textContent === pageLink.textContent),
        );
        await waitUntil(
            () => path === "/installation" || document.querySelector('main [aria-label="View"]'),
            3000,
        );
        for (let frame = 0; frame < 8; frame++) await yieldToBrowser();

        const problems = [];
        if (hasPageOverflow())
            problems.push(`page overflow ${document.documentElement.scrollWidth}`);
        const openPopups = document.querySelectorAll(popupSelector).length;
        if (openPopups > 0) problems.push(`${openPopups} popups open on load`);
        problems.push(
            ...findUnclickableElements()
                .slice(0, 8)
                .map((message) => `blocked: ${message}`),
        );
        if (clickAll) await clickControls(problems);
        if (popups) await checkPopupsFit(problems);

        if (problems.length > 0) failing[path] = problems;
    }

    return { width: innerWidth, checked: pageLinks.length, failing };
}
