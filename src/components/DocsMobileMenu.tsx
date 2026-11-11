import { Menu01 } from "@untitledui/icons";
import { useState } from "react";
import DocsNavigation from "@/components/DocsNavigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

function DocsMobileMenu() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-30 flex h-14 items-center bg-background/80 px-4 backdrop-blur-md lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger render={<Button variant="secondary" size="xs" />}>
                    <Menu01 data-icon="inline-start" />
                    Menu
                </SheetTrigger>

                <SheetContent
                    side="left"
                    className="gap-4 px-5 pt-5 pb-8 data-[side=left]:max-w-72"
                >
                    <SheetTitle>Gantry</SheetTitle>

                    <DocsNavigation onNavigate={() => setIsOpen(false)} />
                </SheetContent>
            </Sheet>
        </header>
    );
}

export default DocsMobileMenu;
