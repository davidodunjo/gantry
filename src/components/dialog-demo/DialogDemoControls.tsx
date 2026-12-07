import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import { type DialogDemo, dialogDemoCloseButtons, dialogDemoFooters } from "@/hooks/useDialogDemo";

type DialogDemoControlsProps = { demo: DialogDemo };

function DialogDemoControls({ demo }: DialogDemoControlsProps) {
    return (
        <div className="flex flex-wrap gap-x-5 gap-y-4">
            <PlaygroundControl
                label="Footer"
                options={dialogDemoFooters}
                value={demo.footer}
                onChange={demo.setFooter}
            />
            <PlaygroundControl
                label="Close button"
                options={dialogDemoCloseButtons}
                value={demo.closeButton}
                onChange={demo.setCloseButton}
            />
        </div>
    );
}

export default DialogDemoControls;
