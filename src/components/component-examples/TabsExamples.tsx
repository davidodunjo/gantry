import { BarChart01, CreditCard01, User01 } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function TabsExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Account settings" className="block p-4 sm:p-6">
                    <Tabs defaultValue="account">
                        <TabsList variant="line" className="max-w-full overflow-x-auto">
                            <TabsTrigger value="account">
                                <User01 className="size-4" />
                                Account
                            </TabsTrigger>
                            <TabsTrigger value="billing">
                                <CreditCard01 className="size-4" />
                                Billing
                            </TabsTrigger>
                            <TabsTrigger value="usage">
                                <BarChart01 className="size-4" />
                                Usage
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="account" className="grid max-w-sm gap-4">
                            <div className="grid gap-1.5">
                                <Label htmlFor="tab-name">Display name</Label>
                                <Input id="tab-name" defaultValue="Olivia Rhye" />
                            </div>
                            <Button className="w-fit">Save</Button>
                        </TabsContent>

                        <TabsContent value="billing" className="text-foreground/80">
                            You are on the Business plan, renewing on July 1.
                        </TabsContent>

                        <TabsContent value="usage" className="text-foreground/80">
                            2,420 of 10,000 requests used this month.
                        </TabsContent>
                    </Tabs>
                </ShowcaseTile>

                <ShowcaseTile label="Chart range" className="p-4 sm:p-6">
                    <div className="flex w-full flex-wrap items-center justify-between gap-3">
                        <p className="text-lg font-medium text-foreground">Revenue</p>
                        <Tabs defaultValue="30d">
                            <TabsList>
                                <TabsTrigger value="7d">7 days</TabsTrigger>
                                <TabsTrigger value="30d">30 days</TabsTrigger>
                                <TabsTrigger value="12m">12 months</TabsTrigger>
                            </TabsList>
                        </Tabs>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default TabsExamples;
