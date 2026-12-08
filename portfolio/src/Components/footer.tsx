import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-display text-lg font-bold tracking-tight">RJB</p>
          <p className="mt-1 text-sm text-muted-foreground">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
        <nav className="flex flex-wrap gap-6 font-display text-sm font-semibold text-muted-foreground">
          <Link href="/work" className="hover:text-primary">
            Work
          </Link>
          <Link href="/#skills" className="hover:text-primary">
            Skills
          </Link>
          <Link href="/#contact" className="hover:text-primary">
            Contact
          </Link>
          <a
            href={site.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary"
          >
            GitHub
          </a>
          <a
            href={site.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
