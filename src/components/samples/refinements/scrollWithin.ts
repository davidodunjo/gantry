function scrollWithin(list: HTMLElement, item: HTMLElement, inset = 0) {
    const listRect = list.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const above = itemRect.top - (listRect.top + inset);
    const below = itemRect.bottom - (listRect.bottom - inset);

    if (above < 0) list.scrollTop += above;
    else if (below > 0) list.scrollTop += below;
}

export default scrollWithin;
