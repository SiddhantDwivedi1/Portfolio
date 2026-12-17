import Section from "./Section";
import { projects } from "../data/portfolio";

export default function Projects() {
    return (
        <Section id="projects" label="A few things I've built" title="Projects I've built.">
            <div className="grid gap-5 md:grid-cols-2">
                {projects.map((p) => (
                    <article
                        key={p.title}
                        className="flex flex-col rounded-xl border border-line bg-surface p-6 transition hover:border-accent"
                    >
                        <p className="text-xs uppercase tracking-widest text-accent">{p.type}</p>
                        <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                        <p className="mt-2 flex-1 text-sm text-muted">{p.desc}</p>

                        <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                            {p.tech.map((t) => (
                                <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                                    {t}
                                </span>
                            ))}
                        </div>

                        <div className="mt-5 flex justify-center gap-3 text-sm md:justify-start">
                            {p.live && (
                                <a href={p.live} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                                    Live site ↗
                                </a>
                            )}
                            {p.github && (
                                <a href={p.github} target="_blank" rel="noreferrer" className="hover:text-accent">
                                    GitHub ↗
                                </a>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </Section>
    );
}