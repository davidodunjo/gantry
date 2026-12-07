import { useSearch } from "@tanstack/react-router";
import type { ReactNode } from "react";
import CommandBlock from "@/components/command-block/CommandBlock";

type ComponentPageProps = {
    name: string;
    description: string;
    children: ReactNode;
};

function ComponentPage({ name, description, children }: ComponentPageProps) {
    const { base } = useSearch({ strict: false });
    const slug = name.toLowerCase().replaceAll(" ", "-");
    const registryName = base === "base" ? `base/${slug}` : slug;

    return (
        <article className="flex flex-col gap-8">
            <header className="flex flex-col gap-2">
                <h1 className="text-3xl font-medium tracking-tight text-foreground">{name}</h1>
                <p className="text-base text-muted-foreground">{description}</p>
            </header>

            {children}

            <section className="flex flex-col gap-3">
                <h2 className="text-lg font-medium text-foreground">Installation</h2>
                <CommandBlock componentNames={[registryName]} />
            </section>
        </article>
    );
}

export default ComponentPage;
