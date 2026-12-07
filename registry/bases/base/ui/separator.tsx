import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { separatorClassName } from "@registry/styles/separator";
import { cn } from "@/lib/utils";

type SeparatorProps = Omit<SeparatorPrimitive.Props, "className"> & { className?: string };

function Separator({ className, orientation = "horizontal", ...props }: SeparatorProps) {
    return (
        <SeparatorPrimitive
            data-slot="separator"
            orientation={orientation}
            className={cn(separatorClassName, className)}
            {...props}
        />
    );
}

export { Separator };
