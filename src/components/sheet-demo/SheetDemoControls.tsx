import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import { type SheetDemo, sheetDemoSides } from "@/hooks/useSheetDemo";

type SheetDemoControlsProps = { demo: SheetDemo };

function SheetDemoControls({ demo }: SheetDemoControlsProps) {
    return (
        <PlaygroundControl
            label="Side"
            options={sheetDemoSides}
            value={demo.side}
            onChange={demo.setSide}
        />
    );
}

export default SheetDemoControls;
