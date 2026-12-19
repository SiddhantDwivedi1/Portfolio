import { useState } from "react";
import Section from "./Section";
import { profile } from "../data/portfolio";

const ENDPOINT = "https://formspree.io/f/moewnroa";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [status, setStatus] = useState("idle"); // idle | sending | sent | error

    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        setStatus("sending");
        try {
            const res = await fetch(ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(form),
            });
            if (res.ok) {
                setStatus("sent");
                setForm({ name: "", email: "", subject: "", message: "" });
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    };

    const input =
        "w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-accent";

    return (
        <Section id="contact" label="Get in touch" title="Let's talk.">
            <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-3 text-sm text-muted">
                    <p>Have a question, an idea, or an opportunity? I'd love to hear from you.</p>
                    <p>📍 {profile.location}</p>
                    <p>
                        ✉️{" "}
                        <a className="hover:text-accent" href={`mailto:${profile.email}`}>
                            {profile.email}
                        </a>
                    </p>
                    <p className="space-x-4 pt-2">
                        <a className="text-accent hover:underline" href={profile.socials.github} target="_blank" rel="noreferrer">GitHub</a>
                        <a className="text-accent hover:underline" href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-4 text-left">
                    <input className={input} name="name" value={form.name} placeholder="Name" required onChange={change} />
                    <input className={input} name="email" type="email" value={form.email} placeholder="Email" required onChange={change} />
                    <input className={input} name="subject" value={form.subject} placeholder="Subject" required onChange={change} />
                    <textarea className={input} name="message" rows="5" value={form.message} placeholder="Message" required onChange={change} />

                    <button
                        disabled={status === "sending"}
                        className="rounded-full bg-accent px-6 py-2.5 font-medium text-bg hover:opacity-90 disabled:opacity-60"
                    >
                        {status === "sending" ? "Sending..." : "Send message"}
                    </button>

                    {status === "sent" && (
                        <p className="text-sm text-accent">Thanks! Your message was sent. I'll get back to you soon.</p>
                    )}
                    {status === "error" && (
                        <p className="text-sm text-red-400">
                            Something went wrong. Please email me directly at {profile.email}.
                        </p>
                    )}
                </form>
            </div>
        </Section>
    );
}