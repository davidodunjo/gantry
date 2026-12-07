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

            <DrawerContent className="flex h-full w-72 max-w-[85vw] flex-col gap-6 border-r bg-background px-3 pt-5 pb-8 shadow-xl">
                <DrawerTitle className="px-3 text-sm font-medium text-foreground">
                    Gantry
                </DrawerTitle>

                <DocsNavigation onNavigate={() => setIsOpen(false)} />
            </DrawerContent>
        </Drawer>
    );
}

export default DocsMobileMenu;
