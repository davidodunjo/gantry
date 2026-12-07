import { Button } from "@registry/bases/ui-sdk/ui/button";
import {
    Drawer,
    DrawerBackdrop,
    DrawerContent,
    DrawerTitle,
    DrawerTrigger,
} from "@ui-sdk/react/drawer";
import { Menu01 } from "@untitledui/icons";
import { useState } from "react";
import DocsNavigation from "@/components/DocsNavigation";

// Below lg the sidebar moves into a sheet that slides in from the left, opened from the top bar.
function DocsMobileMenu() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Drawer side="left" open={isOpen} onOpenChange={setIsOpen} preventEdgeSwipe>
            <DrawerTrigger
                render={
                    <Button
                        variant="ghost"
                        size="icon-xs"
                        aria-label="Menu"
                        className="lg:hidden"
                    />
                }
            >
                <Menu01 />
            </DrawerTrigger>

            <DrawerBackdrop className="bg-black/30" />

            <DrawerContent className="flex h-full w-72 max-w-[85vw] flex-col gap-6 border-r bg-background px-3 pt-5 shadow-xl">
                <DrawerTitle className="px-3 text-sm font-medium text-foreground">
                    Gantry
                </DrawerTitle>

                {/* The list scrolls on its own so the drawer keeps its title in place. */}
                <div className="-mx-3 min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-8">
                    <DocsNavigation onNavigate={() => setIsOpen(false)} />
                </div>
            </DrawerContent>
        </Drawer>
    );
}

export default DocsMobileMenu;
