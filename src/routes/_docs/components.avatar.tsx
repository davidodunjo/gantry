import { avatarSizeNames } from "@registry/styles/avatar";
import { createFileRoute } from "@tanstack/react-router";
import AvatarDemoPreview, {
    avatarDemoContents,
    avatarDemoLayouts,
    avatarDemoStatuses,
} from "@/components/avatar-demo/AvatarDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/avatar")({ component: AvatarPage });

function AvatarPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: avatarSizeNames, initial: "md" },
        content: { options: avatarDemoContents, initial: "photo" },
        status: { options: avatarDemoStatuses, initial: "online" },
        layout: { options: avatarDemoLayouts, initial: "single" },
    });

    return (
        <ComponentPage
            name="Avatar"
            description="Shows a person or team as a photo, with initials or an icon until it loads."
            playground={playground}
        >
            <AvatarDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
