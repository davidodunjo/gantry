import type { SVGProps } from "react";
import { dotIconSizes, type dotIconSizeNames } from "./dot-icon";

type DotIconProps = Omit<SVGProps<SVGSVGElement>, "size"> & {
    size?: (typeof dotIconSizeNames)[number];
};

// A small status dot that takes the text colour. Both bases share this markup.
function DotIcon({ size = "default", ...props }: DotIconProps) {
    const { box, center, radius } = dotIconSizes[size];
    return (
        <svg
            data-slot="dot-icon"
            width={box}
            height={box}
            viewBox={`0 0 ${box} ${box}`}
            fill="none"
            aria-hidden="true"
            {...props}
        >
            <circle cx={center} cy={center} r={radius} fill="currentColor" stroke="currentColor" />
        </svg>
    );
}

export { DotIcon };
