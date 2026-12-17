export default function Section({ id, label, title, children }) {
    return (
        <section id={id} className="mx-auto max-w-5xl px-6 py-20 text-center md:text-left">
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent">{label}</p>
            <h2 className="mb-10 text-3xl font-bold md:text-5xl">{title}</h2>
            {children}
        </section>
    );
}