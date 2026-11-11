import { AlertCircle, CreditCard01, InfoCircle, RefreshCcw01, XClose } from "@untitledui/icons";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

function AlertExamples() {
    const [isReleaseAlertVisible, setIsReleaseAlertVisible] = useState(true);

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Dismiss it" className="min-h-40 p-4 sm:p-6">
                    <AnimatePresence initial={false} mode="wait">
                        {isReleaseAlertVisible ? (
                            <motion.div
                                key="alert"
                                className="w-full"
                                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                                transition={{ duration: 0.18 }}
                            >
                                <Alert>
                                    <InfoCircle />
                                    <AlertTitle>We've just released a new feature</AlertTitle>
                                    <AlertDescription>
                                        Shared workspaces are now on every plan.
                                    </AlertDescription>
                                    <AlertAction>
                                        <Button
                                            variant="ghost"
                                            size="icon-xs"
                                            aria-label="Dismiss"
                                            onClick={() => setIsReleaseAlertVisible(false)}
                                        >
                                            <XClose />
                                        </Button>
                                    </AlertAction>
                                </Alert>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="restore"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <Button
                                    variant="outline"
                                    onClick={() => setIsReleaseAlertVisible(true)}
                                >
                                    <RefreshCcw01 data-icon="inline-start" />
                                    Show it again
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </ShowcaseTile>

                <ShowcaseTile label="Failed payment" className="p-4 sm:p-6">
                    <Alert variant="destructive">
                        <AlertCircle />
                        <AlertTitle>Your last payment failed</AlertTitle>
                        <AlertDescription>
                            <p>Update your card by Friday to keep access to this workspace.</p>
                            <div className="mt-3 flex gap-3">
                                <Button variant="outline" size="xs">
                                    <CreditCard01 data-icon="inline-start" />
                                    Update card
                                </Button>
                                <Button variant="ghost" size="xs">
                                    Contact billing
                                </Button>
                            </div>
                        </AlertDescription>
                    </Alert>
                </ShowcaseTile>

                <ShowcaseTile label="Form error summary" className="p-4 sm:p-6">
                    <div className="grid w-full gap-3">
                        <Alert variant="destructive">
                            <AlertTitle>Fix 2 fields to continue</AlertTitle>
                            <AlertDescription>
                                Company name and billing email are required.
                            </AlertDescription>
                        </Alert>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default AlertExamples;
