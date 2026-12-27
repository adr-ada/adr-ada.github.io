
import { Button } from "./ui/button";
import { Github, Linkedin } from "lucide-react"
import { ModeToggle } from "./mode-toggle";
import { GradientToggle } from "./gradient-toggle";
// import Rachael from "./newpage";

import { Link, useLocation } from 'react-router-dom'

const Header = () => {
    const location = useLocation();
    const isHome = location.pathname === "/";
    const isProjects = location.pathname === "/projects";
    const openGithub = () => {
        window.open("https://github.com/adr-ada", "_blank");
    }
    const openLinkedin = () => {
        window.open("https://www.linkedin.com/in/adriel-adasa/", "_blank");
    }
    return (
        <>
            <div className="w-full border-b border-zinc-200 bg-white/55 backdrop-blur-xl backdrop-saturate-150 dark:border-zinc-800 dark:bg-zinc-950/80">
                <div className="flex w-full flex-col items-center gap-2 px-6 py-3 sm:h-14 sm:flex-row sm:justify-between sm:gap-0 sm:py-0">
                    <h1 className="text-2xl font-bold whitespace-nowrap sm:text-3xl">Adriel Adasa</h1>
                    <nav className="flex items-center gap-3">
                        <Link to="/" className="relative flex h-8 w-16 shrink-0 items-center justify-center" aria-current={isHome ? "page" : undefined}>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-full px-0 border border-transparent bg-transparent text-zinc-500 hover:border-transparent hover:bg-zinc-100 focus-visible:bg-transparent dark:text-zinc-400 dark:hover:bg-zinc-800"
                            >
                                Home
                            </Button>
                            {isHome && <span aria-hidden="true" className="absolute left-1/2 top-full mt-0.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-zinc-400 dark:bg-zinc-500" />}
                        </Link>
                        <Link to="/projects" className="relative flex h-8 w-16 shrink-0 items-center justify-center" aria-current={isProjects ? "page" : undefined}>
                            <Button variant="ghost" size="icon" className="h-8 w-full px-0 border border-transparent bg-transparent text-zinc-500 hover:border-transparent hover:bg-zinc-100 focus-visible:bg-transparent dark:text-zinc-400 dark:hover:bg-zinc-800"
                            >
                                Projects
                            </Button>
                            {isProjects && <span aria-hidden="true" className="absolute left-1/2 top-full mt-0.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-zinc-400 dark:bg-zinc-500" />}
                        </Link>
                        <Button variant="ghost" size="icon" className="h-8 w-8 px-0 border border-transparent hover:border-transparent bg-transparent hover:bg-zinc-200 focus-visible:bg-transparent" onClick={openGithub}>
                            <Github />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 px-0 border border-transparent hover:border-transparent bg-transparent hover:bg-zinc-200 focus-visible:bg-transparent" onClick={openLinkedin}>
                            <Linkedin />
                        </Button>
                        <ModeToggle />
                        <GradientToggle />
                    </nav>
                </div>
            </div >
        </>
    )
}

export default Header;