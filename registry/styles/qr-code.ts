export const qrCodeSizeNames = ["default", "md"] as const;
export const qrCodeSizes = {
    default: { root: "p-2", box: "size-24", px: 96 },
    md: { root: "p-3", box: "size-32", px: 128 },
} as const;

export const qrCodeFrameHandleClassName = "size-3 rounded-tl border-t-2 border-l-2 border-primary";
export const qrCodeGradientScanClassName =
    "absolute bottom-0 h-1/2 w-full border-t border-primary bg-primary/10 mask-[radial-gradient(52.19%_100%_at_50%_0%,#000_0%,rgba(0,0,0,0)_95.31%)]";
