import CopyButton from "@/components/CopyButton";

type CommandBlockProps = { command: string };

function CommandBlock({ command }: CommandBlockProps) {
    return (
        <div className="flex items-center gap-3 rounded-xl bg-card py-1.5 ps-4 pe-1.5 font-mono text-[13px] text-foreground shadow-skeuomorphic ring-1 ring-border ring-inset">
            <code className="min-w-0 flex-1 [scrollbar-width:none] overflow-x-auto whitespace-nowrap">
                {command}
            </code>

            <CopyButton text={command} />
        </div>
    );
}

export default CommandBlock;
