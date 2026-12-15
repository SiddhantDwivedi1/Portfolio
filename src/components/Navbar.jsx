const links = ["about", "projects", "skills", "education", "contact"];

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <a href="#top" className="text-lg font-bold text-accent">Sid.</a>
                <ul className="hidden gap-6 text-sm text-muted md:flex">
                    {links.map((l) => (
                        <li key={l}>
                            <a href={`#${l}`} className="capitalize transition hover:text-white">{l}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}