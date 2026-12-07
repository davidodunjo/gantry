import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import {
    type CardDemo,
    cardDemoFooters,
    cardDemoHeaders,
    cardDemoSizes,
} from "@/hooks/useCardDemo";

const headerLabels = { title: "Title", description: "Description", action: "Action" } as const;

type CardDemoControlsProps = { demo: CardDemo };

function CardDemoControls({ demo }: CardDemoControlsProps) {
    return (
        <div className="flex flex-wrap gap-x-5 gap-y-4">
            <PlaygroundControl
                label="Size"
                options={cardDemoSizes}
                value={demo.size}
                onChange={demo.setSize}
            />
            <PlaygroundControl
                label="Header"
                options={cardDemoHeaders}
                value={demo.header}
                onChange={demo.setHeader}
                optionLabels={headerLabels}
            />
            <PlaygroundControl
                label="Footer"
                options={cardDemoFooters}
                value={demo.footer}
                onChange={demo.setFooter}
            />
        </div>
    );
}

export default CardDemoControls;
