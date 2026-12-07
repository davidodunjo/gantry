import BaseSwitch from "@/components/BaseSwitch";
import ButtonDemoControls from "@/components/button-demo/ButtonDemoControls";
import ButtonDemoPreview from "@/components/button-demo/ButtonDemoPreview";
import CodeBlock from "@/components/CodeBlock";
import CommandBlock from "@/components/command-block/CommandBlock";
import SampleNavigation from "@/components/samples/component-page/SampleNavigation";
import ThemeToggle from "@/components/ThemeToggle";
import type { ComponentBase } from "@/configs/componentBases";
import { useButtonDemo } from "@/hooks/useButtonDemo";

type SampleStackedProps = { base: ComponentBase };

// Bets on shadcn's reading order: install first, then one card holding the preview with its
// code directly below, so the code never hides behind a tab.
function SampleStacked({ base }: SampleStackedProps) {
    const demo = useButtonDemo();

    return (
        <div className="mx-auto flex min-h-dvh max-w-6xl gap-10 px-4 lg:px-8">
            <aside className="sticky top-0 hidden h-dvh w-52 shrink-0 overflow-y-auto py-10 lg:block">
                <SampleNavigation />
            </aside>

            <main className="flex min-w-0 flex-1 flex-col gap-8 py-10">
                <header className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl font-medium tracking-tight text-foreground">
                            Button
                        </h1>
                        <p className="text-base text-muted-foreground">
                            Starts an action or submits a form.
                        </p>
                    </div>
                    <ThemeToggle />
                </header>

                <div className="flex flex-wrap items-end justify-between gap-4">
                    <BaseSwitch />
                    <CommandBlock componentNames={[base === "base" ? "base/button" : "button"]} />
                </div>

                <section className="flex flex-col overflow-hidden rounded-xl ring-1 ring-border ring-inset">
                    <div className="grid min-h-64 place-items-center p-6">
                        <ButtonDemoPreview demo={demo} base={base} />
                    </div>

                    <ButtonDemoControls demo={demo} className="border-t p-4" />

                    <CodeBlock code={demo.file} className="rounded-none ring-0" />
                </section>
            </main>
        </div>
    );
}

export default SampleStacked;
