import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import { type DropdownMenuDemo, dropdownMenuDemoContents } from "@/hooks/useDropdownMenuDemo";

type DropdownMenuDemoControlsProps = { demo: DropdownMenuDemo };

function DropdownMenuDemoControls({ demo }: DropdownMenuDemoControlsProps) {
    return (
        <div className="flex flex-wrap gap-x-5 gap-y-4">
            <PlaygroundControl
                label="Content"
                options={dropdownMenuDemoContents}
                value={demo.content}
                onChange={demo.setContent}
            />
        </div>
    );
}

export default DropdownMenuDemoControls;
