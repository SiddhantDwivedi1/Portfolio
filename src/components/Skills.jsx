import Section from "./Section";
import { skills } from "../data/portfolio";

export default function Skills() {
    return (
        <Section id="skills" label="My developer toolkit" title="My Skill Set.">
            <div className="grid gap-5 md:grid-cols-2">
                {skills.map((s, i) => (
                    <div key={s.title} className="rounded-xl border border-line bg-surface p-6">
                        <span className="text-sm text-accent">0{i + 1}</span>
                        <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                        <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                            {s.items.map((it) => (
                                <span key={it} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{it}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}