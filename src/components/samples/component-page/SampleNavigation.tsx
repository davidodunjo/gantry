// The sidebar list every sample shares, so only the page layout differs between them.
const sampleSections = [
    { title: "Get started", items: ["Introduction", "Installation", "Theming"] },
    { title: "Components", items: ["Button", "Card", "Dialog", "Select"] },
] as const;

function SampleNavigation() {
    return (
        <nav className="flex flex-col gap-6">
            {sampleSections.map((section) => (
                <div key={section.title} className="flex flex-col gap-1">
                    <p className="px-3 text-xs font-medium text-icon-hover">{section.title}</p>

                    {section.items.map((item) => (
                        <span
                            key={item}
                            aria-current={item === "Button" ? "page" : undefined}
                            className="cursor-default rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors duration-100 ease-linear hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground"
                        >
                            {item}
                        </span>
                    ))}
                </div>
            ))}
        </nav>
    );
}

export default SampleNavigation;
