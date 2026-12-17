import { useState } from "react";

const links = ["about", "projects", "skills", "education", "contact"];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <a href="#top" className="text-lg font-bold text-accent">
                    Siddhant
                </a>

                <ul className="hidden gap-6 text-sm text-muted md:flex">
                    {links.map((l) => (
                        <li key={l}>
                            <a href={`#${l}`} className="capitalize transition hover:text-white">
                                {l}
                            </a>
                        </li>
                    ))}
                </ul>


                <button
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                    aria-expanded={open}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-xl md:hidden"
                >
                    {open ? "✕" : "☰"}
                </button>
            </nav>

            {open && (
                <ul className="border-t border-line bg-bg px-6 py-4 text-center md:hidden">
                    {links.map((l) => (
                        <li key={l}>
                            <a
                                href={`#${l}`}
                                onClick={() => setOpen(false)}
                                className="block py-3 text-sm capitalize text-muted transition hover:text-accent"
                            >
                                {l}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    );
}