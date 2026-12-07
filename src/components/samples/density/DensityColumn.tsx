import { Button } from "@registry/bases/ui-sdk/ui/button";
import { Check, ChevronDown, XClose } from "@untitledui/icons";
import {
    densityMenuItems,
    densitySelectedOption,
    densitySelectOptions,
    densitySignOut,
} from "@/components/samples/density/densityData";
import { cn } from "@/lib/utils";

// Every class that changes between the density samples. The markup is the same for all three.
export type DensityStyles = {
    surface: string;
    menu: string;
    menuItem: string;
    menuSeparator: string;
    selectTrigger: string;
    selectList: string;
    // A muted inset group the options sit in. `contents` when a sample has none.
    selectWell: string;
    selectItem: string;
    selectSelectedItem: string;
    isCheckAtEnd: boolean;
    popover: string;
    dialog: string;
    dialogFooter: string;
    dialogButtonSize: "xs" | "default";
    tooltip: string;
};

type DensityColumnProps = { styles: DensityStyles };

// Batch 1's popups drawn open and side by side, so their spacing can be compared at a glance.
function DensityColumn({ styles }: DensityColumnProps) {
    return (
        <div className="flex flex-col gap-6">
            <div className={cn(styles.surface, styles.menu)}>
                {densityMenuItems.map(({ id, label, shortcut, Icon }) => (
                    <div
                        key={id}
                        className={cn(
                            styles.menuItem,
                            id === "settings" && "bg-accent text-accent-foreground",
                        )}
                    >
                        <Icon className="size-4 text-icon" />
                        {label}
                        <span className="ms-auto text-xs text-icon-hover">{shortcut}</span>
                    </div>
                ))}
                <div className={styles.menuSeparator} />
                <div className={cn(styles.menuItem, "text-destructive")}>
                    <densitySignOut.Icon className="size-4" />
                    {densitySignOut.label}
                </div>
            </div>

            <div className="flex flex-col gap-1.5">
                <div className={styles.selectTrigger}>
                    <span className="text-foreground">Phoenix Baker</span>
                    <ChevronDown className="ms-auto size-4 text-icon" />
                </div>
                <div className={cn(styles.surface, styles.selectList)}>
                    <div className={styles.selectWell}>
                        {densitySelectOptions.map((option) => {
                            const isSelected = option.id === densitySelectedOption;

                            return (
                                <div
                                    key={option.id}
                                    className={cn(
                                        styles.selectItem,
                                        isSelected && styles.selectSelectedItem,
                                    )}
                                >
                                    {!styles.isCheckAtEnd && (
                                        <Check
                                            className={cn("size-4", !isSelected && "invisible")}
                                        />
                                    )}
                                    {option.label}
                                    {styles.isCheckAtEnd && isSelected && (
                                        <Check className="ms-auto size-3.5" />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className={cn(styles.surface, styles.popover)}>
                <p className="text-sm font-medium text-foreground">Share project</p>
                <p className="text-sm text-muted-foreground">Anyone with the link can view it.</p>
                <Button variant="outline" size="xs" className="self-start">
                    Copy link
                </Button>
            </div>

            <div className={styles.dialog}>
                <XClose className="absolute top-3 right-3 size-5 text-icon" />
                <div className="flex flex-col gap-0.5 pe-8">
                    <p className="text-base font-medium text-foreground">Delete project?</p>
                    <p className="text-sm text-muted-foreground">
                        This removes it for everyone on the team. You can't undo this.
                    </p>
                </div>
                <div className={styles.dialogFooter}>
                    <Button variant="outline" size={styles.dialogButtonSize}>
                        Cancel
                    </Button>
                    <Button variant="destructive" size={styles.dialogButtonSize}>
                        Delete
                    </Button>
                </div>
            </div>

            <div className={cn(styles.tooltip, "self-start")}>
                <p>Archive</p>
                <p className="text-[11px] opacity-70">Moves it out of the sidebar</p>
            </div>
        </div>
    );
}

export default DensityColumn;
