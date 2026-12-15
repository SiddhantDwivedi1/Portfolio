import { profile } from "../data/portfolio";

export default function Hero() {
    return (
        <section id="top" className="mx-auto max-w-5xl px-6 pb-10 pt-20">
            <div className="flex flex-col items-start gap-10 md:flex-row md:items-center">
                <img
                    src={profile.photo}
                    alt={profile.name}
                    className="h-40 w-40 rounded-2xl border border-line object-cover"
                />
                <div>
                    <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">{profile.role}</p>
                    <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                        {profile.headline[0]} <span className="text-accent">{profile.headline[1]}</span>
                    </h1>
                    <p className="mt-5 max-w-xl text-muted">{profile.intro}</p>

                    <div className="mt-7 flex flex-wrap gap-3">
                        <a href="#projects" className="rounded-full bg-accent px-6 py-2.5 font-medium text-bg transition hover:opacity-90">
                            Explore my work
                        </a>
                        <a href={profile.resume} target="_blank" rel="noreferrer"
                            className="rounded-full border border-line px-6 py-2.5 transition hover:border-accent">
                            Resume
                        </a>
                        <a href="#contact" className="rounded-full border border-line px-6 py-2.5 transition hover:border-accent">
                            Let's connect
                        </a>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-muted">
                        <span>BUILDING WITH:</span>
                        {profile.building.map((b) => (
                            <span key={b} className="rounded-full border border-line px-3 py-1">{b}</span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}