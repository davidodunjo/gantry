import type { AnchorHTMLAttributes } from "react";
import {
    AppGalleryButton,
    AppStoreButton as AppleAppStoreButton,
    GalaxyStoreButton,
    GooglePlayButton,
} from "./app-store-badges";

export const appStoreNames = ["app-store", "google-play", "galaxy-store", "app-gallery"] as const;
export const appStoreSizeNames = ["md", "lg"] as const;

const badges = {
    "app-store": AppleAppStoreButton,
    "google-play": GooglePlayButton,
    "galaxy-store": GalaxyStoreButton,
    "app-gallery": AppGalleryButton,
};

type AppStoreButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
    store: (typeof appStoreNames)[number];
    size?: (typeof appStoreSizeNames)[number];
};

function AppStoreButton({ store, size = "md", ...props }: AppStoreButtonProps) {
    const Badge = badges[store];
    return <Badge data-slot="app-store-button" data-store={store} size={size} {...props} />;
}

export { AppStoreButton };
