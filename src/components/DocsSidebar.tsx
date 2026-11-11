import DocsNavigation from "@/components/DocsNavigation";

function DocsSidebar() {
    return (
        <aside className="fixed top-0 left-[clamp(0.5rem,calc(50vw-33rem),4rem)] hidden max-h-screen w-50 overflow-y-auto py-16 ps-2 lg:block">
            <DocsNavigation />
        </aside>
    );
}

export default DocsSidebar;
