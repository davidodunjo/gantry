import DocsNavigation from "@/components/DocsNavigation";

function DocsSidebar() {
    return (
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r px-3 py-6 lg:block">
            <DocsNavigation />
        </aside>
    );
}

export default DocsSidebar;
