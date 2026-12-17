import { profile } from "../data/portfolio";

export default function Hero() {
    return (
        <section id="top" className="mx-auto max-w-5xl px-6 pb-16 pt-16 md:pb-24 md:pt-28">
            <div className="mx-auto max-w-3xl text-center md:mx-0 md:text-left">
                <p className="mb-5 text-xs uppercase tracking-[0.25em] text-accent">
                    {profile.role}
                </p>

                <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-7xl">
                    {profile.headline}
                </h1>

                <p className="mx-auto mt-7 max-w-2xl text-sm leading-relaxed text-muted md:mx-0 md:text-lg">
                    {profile.intro}
                </p>

                <div className="mt-9 flex flex-wrap justify-center gap-3 md:justify-start">
                    <a
                        href="#projects"
                        className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-bg transition hover:opacity-90"
                    >
                        Explore my work
                    </a>
                    <a
                        href={profile.resume}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-line px-7 py-3 text-sm transition hover:border-accent"
                    >
                        Resume
                    </a>
                    <a
                        href="#contact"
                        className="rounded-full border border-line px-7 py-3 text-sm transition hover:border-accent"
                    >
                        Let's connect
                    </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-[11px] text-muted md:justify-start">
                    <span className="tracking-widest">BUILDING WITH:</span>
                    {profile.building.map((b) => (
                        <span key={b} className="rounded-full border border-line px-3 py-1">
                            {b}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}