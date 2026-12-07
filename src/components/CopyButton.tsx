import { Button } from "@registry/bases/ui-sdk/ui/button";
import { Check, Copy01 } from "@untitledui/icons";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type CopyButtonProps = { text: string; className?: string };

function CopyButton({ text, className }: CopyButtonProps) {
    const [isCopied, setIsCopied] = useState(false);

    async function handleCopy() {
        await navigator.clipboard.writeText(text);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 1500);
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            className={className}
            aria-label={isCopied ? "Copied" : "Copy"}
            onClick={handleCopy}
        >
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                    key={isCopied ? "copied" : "copy"}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.12 }}
                >
                    {isCopied ? <Check className="size-4" /> : <Copy01 className="size-4" />}
                </motion.span>
            </AnimatePresence>
        </Button>
    );
}

export default CopyButton;
