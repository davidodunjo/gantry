import { QRCode as BaseQRCode, QRCodeScan as BaseScan } from "@registry/bases/base/ui/qr-code";
import { QRCode as UiSdkQRCode, QRCodeScan as UiSdkScan } from "@registry/bases/ui-sdk/ui/qr-code";
import type { qrCodeSizeNames } from "@registry/styles/qr-code";
import { useMemo } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const qrCodeDemoStyles = ["square", "dots", "scanning"] as const;

type QrCodeDemoPreviewProps = {
    base: ComponentBase;
    size: (typeof qrCodeSizeNames)[number];
    look: (typeof qrCodeDemoStyles)[number];
};

function QrCodeDemoPreview({ base, size, look }: QrCodeDemoPreviewProps) {
    const isBase = base === "base";
    const QRCode = isBase ? BaseQRCode : UiSdkQRCode;
    const Scan = isBase ? BaseScan : UiSdkScan;
    const options = useMemo(
        () => (look === "dots" ? { dotsOptions: { type: "dots" as const } } : undefined),
        [look],
    );

    return (
        <div className="relative overflow-hidden rounded-lg border">
            <QRCode value="https://gneiss.dev" size={size} options={options} />
            {look === "scanning" && <Scan />}
        </div>
    );
}

export default QrCodeDemoPreview;
