// Scrolls only `list` so `item` is fully in view, never the page (scrollIntoView moves the page
// too). `inset` keeps the item clear of anything floating over the list's edges.
function scrollWithin(list: HTMLElement, item: HTMLElement, inset = 0) {
    const listRect = list.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const above = itemRect.top - (listRect.top + inset);
    const below = itemRect.bottom - (listRect.bottom - inset);

    if (above < 0) list.scrollTop += above;
    else if (below > 0) list.scrollTop += below;
}

export default scrollWithin;
