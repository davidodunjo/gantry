import { Link } from "@tanstack/react-router";
import { componentLinks } from "@/configs/navigationConfig";

const linkClassName =
    "block py-2 text-[15px] tracking-[-0.01em] text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground lg:py-1 lg:text-sm";

type DocsNavigationProps = { onNavigate?: () => void };

function DocsNavigation({ onNavigate }: DocsNavigationProps) {
    return (
        <nav>
            <Link to="/installation" className={linkClassName} onClick={onNavigate}>
                Installation
            </Link>

            <p className="mt-6 mb-1.5 text-sm tracking-[-0.01em] text-muted-foreground/70">
                Components
            </p>

            <ul>
                {componentLinks.map((componentLink) => (
                    <li key={componentLink.name}>
                        <Link
                            {...componentLink.link}
                            className={linkClassName}
                            onClick={onNavigate}
                        >
                            {componentLink.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default DocsNavigation;
