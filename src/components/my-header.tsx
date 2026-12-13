
import { Button } from "./ui/button";
import { Github, Linkedin } from "lucide-react"
import { ModeToggle } from "./mode-toggle";
// import Rachael from "./newpage";

import { Link, useLocation } from 'react-router-dom'

const Header = () => {
    const location = useLocation();
    const openGithub = () => {
        window.open("https://github.com/adr-ada", "_blank");
    }
    const openLinkedin = () => {
        window.open("https://www.linkedin.com/in/adriel-adasa/", "_blank");
    }
    return (
        <>
            <div className="border-grid w-full border-b border-neutral-700 dark:border-neutral-700 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-2 px-6 py-3 sm:h-14 sm:flex-row sm:justify-between sm:gap-0 sm:py-0">
                    <h1 className="metallic-heading text-2xl font-bold whitespace-nowrap sm:text-3xl">Adriel Adasa</h1>
                    <nav className="flex items-center gap-0.5">
                        <Link to="/" aria-current={location.pathname === "/" ? "page" : undefined}>
                            <Button
                                variant="ghost"
                                size="icon"
                                className={`h-8 w-16 px-0 border border-transparent hover:border-transparent bg-transparent hover:bg-zinc-200 focus-visible:bg-transparent ${location.pathname === "/"
                                    ? "chrome-nav-outline bg-zinc-200 text-black dark:bg-zinc-800 dark:text-white"
                                    : "text-neutral-400"
                                    }`}
                            >
                                Home
                            </Button>
                        </Link>
                        <Link to="/projects" aria-current={location.pathname === "/projects" ? "page" : undefined}>
                            <Button variant="ghost" size="icon" className={`h-8 w-16 px-0 border border-transparent hover:border-transparent bg-transparent hover:bg-zinc-200 focus-visible:bg-transparent ${location.pathname === "/projects"
                                ? "chrome-nav-outline bg-zinc-200 text-black dark:bg-zinc-800 dark:text-white"
                                : "text-neutral-400"
                                }`}
                            >
                                Projects
                            </Button>
                        </Link>
                        <Button variant="ghost" size="icon" className="h-8 w-8 px-0 border border-transparent hover:border-transparent bg-transparent hover:bg-zinc-200 focus-visible:bg-transparent" onClick={openGithub}>
                            <Github />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 px-0 border border-transparent hover:border-transparent bg-transparent hover:bg-zinc-200 focus-visible:bg-transparent" onClick={openLinkedin}>
                            <Linkedin />
                        </Button>
                        <ModeToggle />
                    </nav>
                </div>
            </div >
        </>
    )
}

export default Header;