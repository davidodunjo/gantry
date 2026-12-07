import { Button } from "@registry/bases/ui-sdk/ui/button";
import {
    type Social,
    socialBrandClassNames,
    socialLabelGapClassNames,
    socialLogoClassNames,
    socialPaddingClassNames,
} from "@registry/styles/social-button";
import {
    AppleLogo,
    DribbleLogo,
    FacebookLogo,
    FigmaLogo,
    FigmaLogoOutlined,
    GoogleLogo,
    TwitterLogo,
} from "@registry/styles/social-logos";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const logos = {
    google: GoogleLogo,
    facebook: FacebookLogo,
    apple: AppleLogo,
    twitter: TwitterLogo,
    figma: FigmaLogo,
    dribble: DribbleLogo,
};

type SocialButtonProps = Omit<ComponentProps<typeof Button>, "variant" | "size"> & {
    social: Social;
    theme?: "brand" | "color" | "gray";
    size?: "md" | "lg";
};

// Sign in with a network. No children makes it a square icon button (give it an aria-label).
function SocialButton({
    social,
    theme = "brand",
    size = "lg",
    className,
    children,
    ...props
}: SocialButtonProps) {
    const isBrand = theme === "brand";
    const isIconOnly = !children;
    const Logo = social === "figma" && theme === "gray" ? FigmaLogoOutlined : logos[social];
    // Google stays a white button in the brand theme, so its logo is coloured there.
    const isColourful =
        (isBrand && (social === "google" || social === "figma")) ||
        (theme === "color" && social !== "apple" && social !== "twitter");
    const isSolid = isBrand && social !== "google";

    return (
        <Button
            data-social={social}
            variant={isSolid ? "default" : "outline"}
            size={isIconOnly ? (size === "md" ? "icon-md" : "icon-lg") : size}
            className={cn(
                socialLabelGapClassNames[size],
                !isIconOnly && socialPaddingClassNames[size],
                isSolid && socialBrandClassNames[social],
                isSolid && "[&_svg]:text-white",
                className,
            )}
            {...props}
        >
            <Logo
                aria-hidden="true"
                className={cn(
                    socialLogoClassNames[size],
                    theme === "color" &&
                        (social === "apple" || social === "twitter") &&
                        "text-foreground",
                )}
                {...(isColourful ? { colorful: true } : {})}
            />
            {children}
        </Button>
    );
}

export { SocialButton };
