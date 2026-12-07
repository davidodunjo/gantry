import { useState } from "react";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export function useOptionDemo<Size extends string, Option extends string>(
    initialSize: Size,
    initialOption: Option,
) {
    const field = useFieldDemo<Size>(initialSize);
    const [option, setOption] = useState<Option>(initialOption);

    return { ...field, option, setOption };
}

export type OptionDemo<Size extends string, Option extends string> = ReturnType<
    typeof useOptionDemo<Size, Option>
>;
