import { SocialButton as BaseSocialButton } from "@registry/bases/base/ui/social-button";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import { SocialButton as UiSdkSocialButton } from "@registry/bases/ui-sdk/ui/social-button";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type { Social, socialSizeNames, socialThemeNames } from "@registry/styles/social-button";
import type { ComponentBase } from "@/configs/componentBases";

export const socialDemoLabels = ["label", "icon only"] as const;

type SocialButtonDemoPreviewProps = {
    base: ComponentBase;
    social: Social;
    theme: (typeof socialThemeNames)[number];
    size: (typeof socialSizeNames)[number];
    label: (typeof socialDemoLabels)[number];
    disabled: boolean;
};

const names: Record<Social, string> = {
    google: "Google",
    facebook: "Facebook",
    apple: "Apple",
    twitter: "Twitter",
    figma: "Figma",
    dribble: "Dribbble",
};

function SocialButtonDemoPreview({
    base,
    social,
    theme,
    size,
    label,
    disabled,
}: SocialButtonDemoPreviewProps) {
    const isBase = base === "base";
    const SocialButton = isBase ? BaseSocialButton : UiSdkSocialButton;
    const { Tooltip, TooltipContent, TooltipTrigger } = isBase ? BaseTooltip : UiSdkTooltip;

    if (label === "icon only") {
        return (
            <Tooltip>
                <TooltipTrigger
                    render={
                        <SocialButton
                            social={social}
                            theme={theme}
                            size={size}
                            disabled={disabled}
                            aria-label={`Sign in with ${names[social]}`}
                        />
                    }
                />
                <TooltipContent>Sign in with {names[social]}</TooltipContent>
            </Tooltip>
        );
    }

    return (
        <SocialButton social={social} theme={theme} size={size} disabled={disabled}>
            Sign in with {names[social]}
        </SocialButton>
    );
}

export default SocialButtonDemoPreview;
