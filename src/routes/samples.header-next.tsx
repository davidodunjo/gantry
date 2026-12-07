import { createFileRoute } from "@tanstack/react-router";
import HeaderDirection, {
    type HeaderDirectionId,
} from "@/components/samples/header/HeaderDirection";
import ThemeProvider from "@/contexts/theme-context/ThemeProvider";

const samples: { id: HeaderDirectionId; title: string; bet: string }[] = [
    {
        id: "floating",
        title: "D · Floating",
        bet: "No bar. The path and the tools float as two small pills; the page runs to the top.",
    },
    {
        id: "search",
        title: "E · Search",
        bet: "Search is the header. The sidebar already says where you are, so the path goes.",
    },
    {
        id: "title",
        title: "F · Title bar",
        bet: "The header is the page's toolbar: its name, search and the base switch.",
    },
    {
        id: "bare",
        title: "G · Bare",
        bet: "No header on desktop. The sidebar holds mark, search and theme; phones get a thin bar.",
    },
];

export const Route = createFileRoute("/samples/header-next")({ component: HeaderNextSamples });

// Round two for the docs top bar, after David turned down A to C. Each sits in a slice of the page.
function HeaderNextSamples() {
    return (
        <ThemeProvider>
            <main className="mx-auto flex max-w-4xl flex-col gap-10 px-4 py-10">
                <header className="flex flex-col gap-1">
                    <h1 className="text-2xl font-medium tracking-tight text-foreground">
                        Header, round two
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Four directions for the docs top bar.
                    </p>
                </header>

                {samples.map((sample) => (
                    <section key={sample.id} className="flex flex-col gap-3">
                        <div className="flex flex-col gap-0.5">
                            <h2 className="text-sm font-medium text-foreground">{sample.title}</h2>
                            <p className="text-sm text-muted-foreground">{sample.bet}</p>
                        </div>
                        <HeaderDirection direction={sample.id} />
                    </section>
                ))}
            </main>
        </ThemeProvider>
    );
}
