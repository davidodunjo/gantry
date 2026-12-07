import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import { type DrawerDemo, drawerDemoDirections } from "@/hooks/useDrawerDemo";

type DrawerDemoControlsProps = { demo: DrawerDemo };

function DrawerDemoControls({ demo }: DrawerDemoControlsProps) {
    return (
        <PlaygroundControl
            label="Swipe to close"
            options={drawerDemoDirections}
            value={demo.direction}
            onChange={demo.setDirection}
        />
    );
}

export default DrawerDemoControls;
