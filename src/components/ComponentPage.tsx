import type { ReactNode } from "react";
import CommandBlock from "@/components/command-block/CommandBlock";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import { toComponentSlug } from "@/configs/navigationConfig";
import { useComponentBase } from "@/hooks/useComponentBase";
import type { Playground } from "@/hooks/usePlayground";

type ComponentPageProps = {
    name: string;
    description: string;
    playground?: Playground;
    children: ReactNode;
};

function ComponentPage({ name, description, playground, children }: ComponentPageProps) {
    const base = useComponentBase();
    const slug = toComponentSlug(name);
    const registryName = base === "base" ? `base/${slug}` : slug;

    return (
        <article className="flex flex-col gap-8">
            <header className="flex flex-col gap-2">
                <h1 className="text-3xl font-medium tracking-tight text-foreground">{name}</h1>
                <p className="text-base text-muted-foreground">{description}</p>
            </header>

            <ComponentPlayground playground={playground}>{children}</ComponentPlayground>

            <section className="flex flex-col gap-3">
                <h2 className="text-lg font-medium text-foreground">Installation</h2>
                <CommandBlock componentNames={[registryName]} />
            </section>
        </article>
    );
}

export default ComponentPage;
