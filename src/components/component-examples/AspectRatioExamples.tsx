import { Image01, PlayCircle } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const placeholderSurface =
    "grid place-items-center overflow-hidden rounded-xl bg-linear-to-br from-accent to-foreground/10";

const galleryPhotos = ["Front", "Side", "Back"];

function AspectRatioExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Video card" className="p-4 sm:p-6">
                    <div className="w-full max-w-sm">
                        <AspectRatio ratio={16 / 9} className={placeholderSurface}>
                            <PlayCircle className="size-10 text-foreground/40" />
                        </AspectRatio>
                        <p className="mt-3 text-sm font-medium text-foreground/80">
                            Getting started with shared workspaces
                        </p>
                        <p className="text-sm text-muted-foreground">4 min watch</p>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Product gallery" className="p-4 sm:p-6">
                    <div className="grid w-full grid-cols-3 gap-2 sm:gap-3">
                        {galleryPhotos.map((photo) => (
                            <AspectRatio key={photo} ratio={1} className={placeholderSurface}>
                                <span className="text-xs text-muted-foreground">{photo}</span>
                            </AspectRatio>
                        ))}
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Article banner" className="p-4 sm:p-6">
                    <AspectRatio ratio={21 / 9} className={`w-full ${placeholderSurface}`}>
                        <Image01 className="size-8 text-foreground/40" />
                    </AspectRatio>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default AspectRatioExamples;
