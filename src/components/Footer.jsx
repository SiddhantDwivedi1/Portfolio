import { profile } from "../data/portfolio";

export default function Footer() {
    return (
        <footer className="border-t border-line py-8 text-center text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}. Designed & built by me.
        </footer>
    );
}