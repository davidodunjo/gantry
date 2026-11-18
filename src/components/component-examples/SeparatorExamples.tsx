import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const profileStats = [
    { label: "Projects", value: "24" },
    { label: "Reviews", value: "128" },
    { label: "Teams", value: "6" },
];

const footerLinks = ["Privacy", "Terms", "Contact"];

function SeparatorExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Settings section" className="p-4 sm:p-6">
                    <div className="w-full">
                        <p className="text-lg font-medium text-foreground">Profile</p>
                        <p className="text-sm text-muted-foreground">
                            Update your photo and personal details.
                        </p>
                        <Separator className="my-4" />
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-sm text-foreground/80">Public profile</p>
                            <Button variant="outline" size="xs">
                                Edit
                            </Button>
                        </div>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Stats row" className="p-4 sm:p-6">
                    <div className="flex h-12 items-center justify-center gap-6 sm:gap-10">
                        {profileStats.map((profileStat, statIndex) => (
                            <div
                                key={profileStat.label}
                                className="flex h-full items-center gap-6 sm:gap-10"
                            >
                                {statIndex > 0 && <Separator orientation="vertical" />}
                                <div className="text-center">
                                    <p className="text-lg font-medium text-foreground">
                                        {profileStat.value}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {profileStat.label}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Footer links" className="p-4 sm:p-6">
                    <div className="flex h-5 items-center gap-3 text-sm text-muted-foreground">
                        {footerLinks.map((footerLink, linkIndex) => (
                            <div key={footerLink} className="flex h-full items-center gap-3">
                                {linkIndex > 0 && <Separator orientation="vertical" />}
                                <a
                                    href={`#${footerLink}`}
                                    className="transition-colors duration-feedback ease-feedback hover:text-foreground"
                                >
                                    {footerLink}
                                </a>
                            </div>
                        ))}
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default SeparatorExamples;
