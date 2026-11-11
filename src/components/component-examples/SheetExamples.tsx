import { Menu01, ShoppingBag01, FilterLines } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

const navigationItems = ["Dashboard", "Projects", "Reports", "Settings"];
const categoryFilters = ["Design", "Engineering", "Marketing", "Operations"];
const cartItems = [
    { name: "Wool overshirt", price: "$148" },
    { name: "Canvas tote", price: "$38" },
];

function SheetExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Edit details" className="p-4 sm:p-6">
                    <Sheet>
                        <SheetTrigger render={<Button />}>Edit profile</SheetTrigger>
                        <SheetContent>
                            <SheetHeader>
                                <SheetTitle>Edit profile</SheetTitle>
                                <SheetDescription>
                                    Changes show up across the workspace.
                                </SheetDescription>
                            </SheetHeader>
                            <div className="grid gap-4 px-4 md:px-6">
                                <div className="grid gap-1.5">
                                    <Label htmlFor="sheet-name">Name</Label>
                                    <Input id="sheet-name" defaultValue="Olivia Rhye" />
                                </div>
                                <div className="grid gap-1.5">
                                    <Label htmlFor="sheet-email">Email</Label>
                                    <Input
                                        id="sheet-email"
                                        type="email"
                                        defaultValue="olivia@example.com"
                                    />
                                </div>
                            </div>
                            <SheetFooter>
                                <SheetClose render={<Button variant="outline" />}>
                                    Cancel
                                </SheetClose>
                                <SheetClose render={<Button />}>Save changes</SheetClose>
                            </SheetFooter>
                        </SheetContent>
                    </Sheet>
                </ShowcaseTile>

                <ShowcaseTile label="Mobile navigation" className="p-4 sm:p-6">
                    <Sheet>
                        <SheetTrigger render={<Button variant="outline" />}>
                            <Menu01 data-icon="inline-start" />
                            Menu
                        </SheetTrigger>
                        <SheetContent side="left" className="data-[side=left]:max-w-72">
                            <SheetHeader>
                                <SheetTitle>Acme</SheetTitle>
                            </SheetHeader>
                            <nav className="grid gap-0.5 px-2 md:px-4">
                                {navigationItems.map((navigationItem) => (
                                    <SheetClose
                                        key={navigationItem}
                                        render={
                                            <Button variant="ghost" className="justify-start" />
                                        }
                                    >
                                        {navigationItem}
                                    </SheetClose>
                                ))}
                            </nav>
                        </SheetContent>
                    </Sheet>
                </ShowcaseTile>

                <ShowcaseTile label="Filters" className="p-4 sm:p-6">
                    <Sheet>
                        <SheetTrigger render={<Button variant="outline" />}>
                            <FilterLines data-icon="inline-start" />
                            Filters
                        </SheetTrigger>
                        <SheetContent side="bottom">
                            <SheetHeader>
                                <SheetTitle>Filter by team</SheetTitle>
                            </SheetHeader>
                            <div className="grid gap-3 px-4 sm:grid-cols-2 md:px-6">
                                {categoryFilters.map((categoryFilter) => (
                                    <div key={categoryFilter} className="flex items-center gap-2.5">
                                        <Checkbox id={`sheet-${categoryFilter}`} />
                                        <Label htmlFor={`sheet-${categoryFilter}`}>
                                            {categoryFilter}
                                        </Label>
                                    </div>
                                ))}
                            </div>
                            <SheetFooter>
                                <SheetClose render={<Button />}>Show results</SheetClose>
                            </SheetFooter>
                        </SheetContent>
                    </Sheet>
                </ShowcaseTile>

                <ShowcaseTile label="Cart" className="p-4 sm:p-6">
                    <Sheet>
                        <SheetTrigger render={<Button variant="outline" />}>
                            <ShoppingBag01 data-icon="inline-start" />
                            Cart
                        </SheetTrigger>
                        <SheetContent>
                            <SheetHeader>
                                <SheetTitle>Your cart</SheetTitle>
                                <SheetDescription>2 items</SheetDescription>
                            </SheetHeader>
                            <ul className="grid gap-3 px-4 md:px-6">
                                {cartItems.map((cartItem) => (
                                    <li
                                        key={cartItem.name}
                                        className="flex justify-between gap-3 text-sm text-foreground/80"
                                    >
                                        {cartItem.name}
                                        <span className="tabular-nums">{cartItem.price}</span>
                                    </li>
                                ))}
                            </ul>
                            <SheetFooter>
                                <SheetClose render={<Button className="w-full" />}>
                                    Checkout
                                </SheetClose>
                            </SheetFooter>
                        </SheetContent>
                    </Sheet>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default SheetExamples;
