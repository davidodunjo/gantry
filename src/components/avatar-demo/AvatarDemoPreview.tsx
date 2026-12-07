import * as BaseAvatar from "@registry/bases/base/ui/avatar";
import * as UiSdkAvatar from "@registry/bases/ui-sdk/ui/avatar";
import type { AvatarSize } from "@registry/styles/avatar";
import { User01 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";
import { demoAvatarSrcs } from "@/configs/demoPeople";

export const avatarDemoContents = ["photo", "initials", "icon"] as const;
export const avatarDemoStatuses = ["none", "online", "offline"] as const;
export const avatarDemoLayouts = ["single", "group"] as const;

type AvatarDemoPreviewProps = {
    base: ComponentBase;
    size: AvatarSize;
    content: (typeof avatarDemoContents)[number];
    status: (typeof avatarDemoStatuses)[number];
    layout: (typeof avatarDemoLayouts)[number];
};

const people = [
    { name: "Olivia Rhye", initials: "OR", src: demoAvatarSrcs.olivia },
    { name: "Phoenix Baker", initials: "PB", src: demoAvatarSrcs.phoenix },
    { name: "Lana Steiner", initials: "LS", src: demoAvatarSrcs.lana },
];

function AvatarDemoPreview({ base, size, content, status, layout }: AvatarDemoPreviewProps) {
    const { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } =
        base === "base" ? BaseAvatar : UiSdkAvatar;

    function renderAvatar(person: (typeof people)[number], showStatus: boolean) {
        return (
            <Avatar key={person.name} size={size}>
                {content === "photo" && <AvatarImage src={person.src} alt={person.name} />}
                <AvatarFallback>
                    {content === "icon" ? <User01 aria-label={person.name} /> : person.initials}
                </AvatarFallback>
                {showStatus && status !== "none" && <AvatarBadge status={status} />}
            </Avatar>
        );
    }

    if (layout === "single") {
        return renderAvatar(people[0], true);
    }

    return (
        <AvatarGroup>
            {people.map((person) => renderAvatar(person, false))}
            <AvatarGroupCount>+4</AvatarGroupCount>
        </AvatarGroup>
    );
}

export default AvatarDemoPreview;
