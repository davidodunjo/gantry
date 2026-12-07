import BaseSwitch from "@/components/BaseSwitch";
import ButtonDemoPreview from "@/components/button-demo/ButtonDemoPreview";
import CodeBlock from "@/components/CodeBlock";
import CommandBlock from "@/components/command-block/CommandBlock";
import PlaygroundControls from "@/components/component-playground/PlaygroundControls";
import SampleNavigation from "@/components/samples/component-page/SampleNavigation";
import ThemeToggle from "@/components/ThemeToggle";
import type { ComponentBase } from "@/configs/componentBases";
import { useButtonDemo } from "@/hooks/useButtonDemo";

type SampleWorkbenchProps = { base: ComponentBase };

function SampleWorkbench({ base }: SampleWorkbenchProps) {
    const demo = useButtonDemo();

    return (
        <div className="flex min-h-dvh">
            <aside className="sticky top-0 hidden h-dvh w-56 shrink-0 flex-col gap-6 overflow-y-auto bg-secondary px-3 py-5 lg:flex">
                <span className="px-3 text-sm font-medium text-foreground">Gneiss</span>
                <SampleNavigation />
            </aside>

            <main className="flex min-w-0 flex-1 flex-col gap-6 p-4 lg:p-6">
                <header className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-2xl font-medium tracking-tight text-foreground">
                            Button
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Starts an action or submits a form.
                        </p>
                    </div>
                    <ThemeToggle />
                </header>

                <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_18rem]">
                    <div className="grid min-h-96 place-items-center rounded-xl bg-secondary p-6">
                        <ButtonDemoPreview base={base} {...demo.playground.values} />
                    </div>

                    <div className="flex flex-col gap-5 rounded-xl p-4 ring-1 ring-border ring-inset">
                        <BaseSwitch />
                        <PlaygroundControls playground={demo.playground} className="flex-col" />
                    </div>
                </div>

                <CommandBlock componentNames={[base === "base" ? "base/button" : "button"]} />

                <CodeBlock code={demo.file} />
            </main>
        </div>
    );
}

export default SampleWorkbench;
