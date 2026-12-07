import * as BaseQrCode from "@registry/bases/base/ui/qr-code";
import * as UiSdkQrCode from "@registry/bases/ui-sdk/ui/qr-code";
import type { qrCodeSizeNames } from "@registry/styles/qr-code";
import type { ComponentBase } from "@/configs/componentBases";

export const qrCodeDemoStyles = ["square", "dots", "scanning"] as const;

type QrCodeDemoPreviewProps = {
    base: ComponentBase;
    size: (typeof qrCodeSizeNames)[number];
    style: (typeof qrCodeDemoStyles)[number];
};

const dotStyleOptions = { dotsOptions: { type: "dots" } } as const;

function QrCodeDemoPreview({ base, size, style }: QrCodeDemoPreviewProps) {
    const { QRCode, QRCodeScan } = base === "base" ? BaseQrCode : UiSdkQrCode;

    return (
        <div className="relative overflow-hidden rounded-lg border">
            <QRCode
                value="https://gneiss.dev"
                size={size}
                options={style === "dots" ? dotStyleOptions : undefined}
            />
            {style === "scanning" && <QRCodeScan />}
        </div>
    );
}

export default QrCodeDemoPreview;
