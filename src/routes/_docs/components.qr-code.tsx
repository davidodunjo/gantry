import { qrCodeSizeNames } from "@registry/styles/qr-code";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import QrCodeDemoPreview, { qrCodeDemoStyles } from "@/components/qr-code-demo/QrCodeDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/qr-code")({ component: QrCodePage });

function QrCodePage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: qrCodeSizeNames, initial: "default" },
        style: { options: qrCodeDemoStyles, initial: "square" },
    });

    return (
        <ComponentPage
            name="QR Code"
            description="Encodes a link or text as a QR code inside corner marks."
            playground={playground}
        >
            <QrCodeDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
