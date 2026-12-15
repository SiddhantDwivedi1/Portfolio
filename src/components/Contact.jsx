import { useState } from "react";
import Section from "./Section";
import { profile } from "../data/portfolio";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = (e) => {
        e.preventDefault();
        const body = `${form.message}\n\nFrom: ${form.name} (${form.email})`;
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    };

    const input = "w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm outline-none focus:border-accent";

    return (
        <Section id="contact" label="Get in touch" title="Let's talk.">
            <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-3 text-sm text-muted">
                    <p>Have a question, an idea, or an opportunity? I'd love to hear from you.</p>
                    <p>📍 {profile.location}</p>
                    <p>✉️ <a className="hover:text-accent" href={`mailto:${profile.email}`}>{profile.email}</a></p>
                    <p className="space-x-4 pt-2">
                        <a className="text-accent hover:underline" href={profile.socials.github} target="_blank" rel="noreferrer">GitHub</a>
                        <a className="text-accent hover:underline" href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-4">
                    <input className={input} name="name" placeholder="Name" required onChange={change} />
                    <input className={input} name="email" type="email" placeholder="Email" required onChange={change} />
                    <input className={input} name="subject" placeholder="Subject" required onChange={change} />
                    <textarea className={input} name="message" rows="5" placeholder="Message" required onChange={change} />
                    <button className="rounded-full bg-accent px-6 py-2.5 font-medium text-bg hover:opacity-90">Send message</button>
                </form>
            </div>
        </Section>
    );
}