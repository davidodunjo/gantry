import {
    Avatar as BaseAvatar,
    AvatarBadge as BaseAvatarBadge,
    AvatarFallback as BaseAvatarFallback,
    AvatarGroup as BaseAvatarGroup,
    AvatarGroupCount as BaseAvatarGroupCount,
    AvatarImage as BaseAvatarImage,
} from "@registry/bases/base/ui/avatar";
import {
    Avatar as UiSdkAvatar,
    AvatarBadge as UiSdkAvatarBadge,
    AvatarFallback as UiSdkAvatarFallback,
    AvatarGroup as UiSdkAvatarGroup,
    AvatarGroupCount as UiSdkAvatarGroupCount,
    AvatarImage as UiSdkAvatarImage,
} from "@registry/bases/ui-sdk/ui/avatar";
import type { AvatarSize } from "@registry/styles/avatar";
import { User01 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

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
    {
        name: "Olivia Rhye",
        initials: "OR",
        src: "https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80",
    },
    {
        name: "Phoenix Baker",
        initials: "PB",
        src: "https://www.untitledui.com/images/avatars/phoenix-baker?fm=webp&q=80",
    },
    {
        name: "Lana Steiner",
        initials: "LS",
        src: "https://www.untitledui.com/images/avatars/lana-steiner?fm=webp&q=80",
    },
];

function AvatarDemoPreview({ base, size, content, status, layout }: AvatarDemoPreviewProps) {
    const isBase = base === "base";
    const Avatar = isBase ? BaseAvatar : UiSdkAvatar;
    const AvatarBadge = isBase ? BaseAvatarBadge : UiSdkAvatarBadge;
    const AvatarFallback = isBase ? BaseAvatarFallback : UiSdkAvatarFallback;
    const AvatarGroup = isBase ? BaseAvatarGroup : UiSdkAvatarGroup;
    const AvatarGroupCount = isBase ? BaseAvatarGroupCount : UiSdkAvatarGroupCount;
    const AvatarImage = isBase ? BaseAvatarImage : UiSdkAvatarImage;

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
