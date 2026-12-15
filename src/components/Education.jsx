import Section from "./Section";
import { education } from "../data/portfolio";

export default function Education() {
    return (
        <Section id="education" label="Education & development" title="My Academic Journey.">
            <div className="space-y-4 border-l border-line pl-6">
                {education.map((e) => (
                    <div key={e.degree} className="relative rounded-xl border border-line bg-surface p-6">
                        <span aria-hidden="true" className="absolute -left-8 top-8 h-3 w-3 rounded-full bg-accent" />
                        <p className="text-xs text-accent">{e.period} · {e.status}</p>
                        <h3 className="mt-1 text-lg font-semibold">{e.degree}</h3>
                        <p className="text-sm text-muted">{e.school}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
}