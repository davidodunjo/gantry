import { cn } from "cn";

const highlightPattern = /("[^"]*"|<\/?[\w.]+|\/?>)/;

type PlaygroundCodeProps = { code: string };

function PlaygroundCode({ code }: PlaygroundCodeProps) {
    return (
        <pre className="h-full [scrollbar-width:none] overflow-auto px-6 pt-14 pb-6 font-mono text-[13px] leading-5 text-foreground/70">
            <code>
                {code.split(highlightPattern).map((codePart, partIndex) => (
                    <span
                        key={`${partIndex}-${codePart}`}
                        className={cn(
                            codePart.startsWith('"') && "text-muted-foreground",
                            /^<|^\/?>$/.test(codePart) && "text-foreground",
                        )}
                    >
                        {codePart}
                    </span>
                ))}
            </code>
        </pre>
    );
}

export default PlaygroundCode;
