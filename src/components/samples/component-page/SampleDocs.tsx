import ButtonDemoControls from "@/components/button-demo/ButtonDemoControls";
import ButtonDemoPreview from "@/components/button-demo/ButtonDemoPreview";
import CommandBlock from "@/components/command-block/CommandBlock";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import SampleNavigation from "@/components/samples/component-page/SampleNavigation";
import ThemeToggle from "@/components/ThemeToggle";
import type { ComponentBase } from "@/configs/componentBases";
import { useButtonDemo } from "@/hooks/useButtonDemo";

type SampleDocsProps = { base: ComponentBase };

// Bets on Untitled's own docs: a top bar with the path, a bordered sidebar, and one reading column.
function SampleDocs({ base }: SampleDocsProps) {
    const demo = useButtonDemo();

    return (
        <div className="min-h-dvh">
            <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b bg-background/90 px-4 backdrop-blur-md lg:px-6">
                <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium text-foreground">Gantry</span>
                    <span className="text-icon">/</span>
                    <span className="text-muted-foreground">Components</span>
                    <span className="text-icon">/</span>
                    <span className="font-medium text-secondary-foreground">Button</span>
                </div>
                <ThemeToggle />
            </header>

            <div className="flex">
                <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r px-3 py-6 lg:block">
                    <SampleNavigation />
                </aside>

                <main className="mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-8 px-4 py-10 lg:px-10">
                    <header className="flex flex-col gap-2">
                        <h1 className="text-3xl font-medium tracking-tight text-foreground">
                            Button
                        </h1>
                        <p className="text-base text-muted-foreground">
                            Starts an action or submits a form.
                        </p>
                    </header>

                    <ComponentPlayground
                        stageKey={`${base}-${demo.variant}-${demo.buttonSize}-${demo.icon}`}
                        controls={<ButtonDemoControls demo={demo} />}
                    >
                        <ButtonDemoPreview demo={demo} base={base} />
                    </ComponentPlayground>

                    <section className="flex flex-col gap-3">
                        <h2 className="text-lg font-medium text-foreground">Installation</h2>
                        <CommandBlock
                            componentNames={[base === "base" ? "base/button" : "button"]}
                        />
                    </section>
                </main>
            </div>
        </div>
    );
}

export default SampleDocs;
