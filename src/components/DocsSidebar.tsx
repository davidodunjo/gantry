import { Link } from "@tanstack/react-router";
import { componentLinks } from "@/configs/navigationConfig";

const linkClassName =
    "block py-1 text-sm tracking-[-0.01em] text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground";

function DocsSidebar() {
    return (
        <aside className="fixed top-0 left-[clamp(0.5rem,calc(50vw-33rem),4rem)] hidden max-h-screen w-50 overflow-y-auto py-16 ps-2 lg:block">
            <nav>
                <Link to="/installation" className={linkClassName}>
                    Installation
                </Link>

                <p className="mt-6 mb-1.5 text-sm tracking-[-0.01em] text-muted-foreground/70">
                    Components
                </p>

                <ul>
                    {componentLinks.map((componentLink) => (
                        <li key={componentLink.name}>
                            <Link {...componentLink.link} className={linkClassName}>
                                {componentLink.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}

export default DocsSidebar;
