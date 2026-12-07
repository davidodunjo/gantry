import type { HTMLAttributes } from "react";
import { BoxIllustration } from "./illustration-shapes/box";
import { CloudIllustration } from "./illustration-shapes/cloud";
import { CreditCardIllustration } from "./illustration-shapes/credit-card";
import { DocumentsIllustration } from "./illustration-shapes/documents";

export const illustrationNames = ["box", "cloud", "documents", "credit-card"] as const;
export const illustrationSizeNames = ["sm", "md", "lg"] as const;

const illustrations = {
    box: BoxIllustration,
    cloud: CloudIllustration,
    documents: DocumentsIllustration,
    "credit-card": CreditCardIllustration,
};

type IllustrationProps = HTMLAttributes<HTMLDivElement> & {
    type: (typeof illustrationNames)[number];
    size?: (typeof illustrationSizeNames)[number];
    svgClassName?: string;
    childrenClassName?: string;
};

// Untitled's four empty-state illustrations. The icon in the middle is `children` (a 24 to 28px
// Untitled icon by default). No behaviour, so both bases re-export this markup.
function Illustration({ type, size = "lg", ...props }: IllustrationProps) {
    const Component = illustrations[type];
    return <Component data-slot="illustration" data-type={type} size={size} {...props} />;
}

export { Illustration };
