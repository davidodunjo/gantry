import { buttonSpinnerClassName } from "@registry/styles/button";

// Untitled UI's loading spinner: a faint track with a spinning arc.
function ButtonSpinner() {
    return (
        <svg
            data-slot="button-spinner"
            aria-hidden="true"
            fill="none"
            viewBox="0 0 20 20"
            className={buttonSpinnerClassName}
        >
            <circle className="stroke-current opacity-30" cx="10" cy="10" r="8" strokeWidth="2" />
            <circle
                className="origin-center animate-spin stroke-current"
                cx="10"
                cy="10"
                r="8"
                strokeWidth="2"
                strokeDasharray="12.5 50"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default ButtonSpinner;
