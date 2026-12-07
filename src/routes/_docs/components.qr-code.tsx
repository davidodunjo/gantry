import { qrCodeSizeNames } from "@registry/styles/qr-code";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import QrCodeDemoPreview, { qrCodeDemoStyles } from "@/components/qr-code-demo/QrCodeDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/qr-code")({
    validateSearch: validateBaseSearch,
    component: Page,
});

function Page() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [size, setSize] = useState<(typeof qrCodeSizeNames)[number]>("default");
    const [look, setLook] = useState<(typeof qrCodeDemoStyles)[number]>("square");

    return (
        <ComponentPage
            name="QR Code"
            description="Encodes a link or text as a QR code inside corner marks."
        >
            <ComponentPlayground
                stageKey={`${base}-${size}-${look}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Size"
                            options={qrCodeSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Style"
                            options={qrCodeDemoStyles}
                            value={look}
                            onChange={setLook}
                        />
                    </div>
                }
            >
                <QrCodeDemoPreview base={base} size={size} look={look} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
