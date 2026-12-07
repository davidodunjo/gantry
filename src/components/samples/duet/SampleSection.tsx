import type { ReactNode } from "react";

type SampleSectionProps = { title: string; bet: string; children: ReactNode };

// One idea on the duet samples page: its name, what it bets on, then the sample on a soft stage.
function SampleSection({ title, bet, children }: SampleSectionProps) {
    return (
        <section className="flex flex-col gap-3">
            <div className="flex flex-col gap-0.5">
                <h2 className="text-sm font-medium text-foreground">{title}</h2>
                <p className="text-sm text-muted-foreground">{bet}</p>
            </div>
            <div className="flex min-h-40 flex-wrap items-center justify-center gap-6 rounded-xl bg-secondary px-4 py-8">
                {children}
            </div>
        </section>
    );
}

export default SampleSection;
