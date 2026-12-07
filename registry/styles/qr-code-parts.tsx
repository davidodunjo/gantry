import type { Options } from "qr-code-styling";
import { type ComponentProps, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
    qrCodeFrameHandleClassName,
    qrCodeGradientScanClassName,
    type qrCodeSizeNames,
    qrCodeSizes,
} from "./qr-code";

type QRCodeProps = Omit<ComponentProps<"div">, "children"> & {
    // The text or URL to encode.
    value: string;
    // Passed to qr-code-styling: dot shapes, colours, a centre image.
    options?: Options;
    size?: (typeof qrCodeSizeNames)[number];
};

function FrameHandle({ className }: { className: string }) {
    return (
        <div aria-hidden="true" className={cn(qrCodeFrameHandleClassName, "absolute", className)} />
    );
}

// The scanning animation that sits over a QR code while it is being read.
function QRCodeScan({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="qr-code-scan"
            aria-hidden="true"
            className={cn(qrCodeGradientScanClassName, className)}
            {...props}
        />
    );
}

// QR Code draws with qr-code-styling, loaded on the client only (the library reads `window`), and
// shows the result as an SVG image so React keeps owning the markup. The code sits on white in both
// themes because scanners need dark modules on a light ground. No behaviour to swap, so both bases
// re-export this component.
function QRCode({ value, options, size = "default", className, ...props }: QRCodeProps) {
    const [src, setSrc] = useState<string>();
    const { px, root, box } = qrCodeSizes[size];

    useEffect(() => {
        let url: string | undefined;
        let cancelled = false;
        void import("qr-code-styling").then(async ({ default: QRCodeStyling }) => {
            const code = new QRCodeStyling({
                width: px,
                height: px,
                data: value,
                type: "svg",
                ...options,
            });
            const blob = await code.getRawData("svg");
            if (cancelled || !(blob instanceof Blob)) return;
            url = URL.createObjectURL(blob);
            setSrc(url);
        });
        return () => {
            cancelled = true;
            if (url) URL.revokeObjectURL(url);
        };
    }, [value, options, px]);

    return (
        <div
            data-slot="qr-code"
            data-size={size}
            className={cn("relative flex items-center justify-center bg-white", root, className)}
            {...props}
        >
            <div className={cn("flex items-center justify-center", box)}>
                {src && <img src={src} width={px} height={px} alt={`QR code for ${value}`} />}
            </div>
            <FrameHandle className="top-0 left-0" />
            <FrameHandle className="top-0 right-0 rotate-90" />
            <FrameHandle className="right-0 bottom-0 rotate-180" />
            <FrameHandle className="bottom-0 left-0 -rotate-90" />
        </div>
    );
}

export { QRCode, QRCodeScan };
