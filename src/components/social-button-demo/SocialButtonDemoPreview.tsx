import * as BaseSocialButton from "@registry/bases/base/ui/social-button";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import * as UiSdkSocialButton from "@registry/bases/ui-sdk/ui/social-button";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type { Social, socialSizeNames, socialThemeNames } from "@registry/styles/social-button";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";

export const socialDemoLabels = ["label", "icon only"] as const;

type SocialButtonDemoPreviewProps = {
    base: ComponentBase;
    social: Social;
    theme: (typeof socialThemeNames)[number];
    size: (typeof socialSizeNames)[number];
    label: (typeof socialDemoLabels)[number];
    state: (typeof disabledDemoStates)[number];
};

const socialDisplayNames: Record<Social, string> = {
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
    state,
}: SocialButtonDemoPreviewProps) {
    const { SocialButton } = base === "base" ? BaseSocialButton : UiSdkSocialButton;
    const { Tooltip, TooltipContent, TooltipTrigger } =
        base === "base" ? BaseTooltip : UiSdkTooltip;
    const disabled = state === "disabled";
    const signInText = `Sign in with ${socialDisplayNames[social]}`;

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
                            aria-label={signInText}
                        />
                    }
                />
                <TooltipContent>{signInText}</TooltipContent>
            </Tooltip>
        );
    }

    return (
        <SocialButton social={social} theme={theme} size={size} disabled={disabled}>
            {signInText}
        </SocialButton>
    );
}

export default SocialButtonDemoPreview;
