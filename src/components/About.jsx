import Section from "./Section";
import { principles } from "../data/portfolio";

export default function About() {
    return (
        <Section id="about" label="What guides my work" title="Good results start with good questions.">
            <div className="grid gap-4 md:grid-cols-3">
                {principles.map((p) => (
                    <div key={p.n} className="rounded-xl border border-line bg-surface p-6">
                        <span className="text-sm text-accent">{p.n}</span>
                        <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                        <p className="mt-2 text-sm text-muted">{p.text}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
}