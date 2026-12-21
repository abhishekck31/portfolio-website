import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="flex items-center justify-between gap-4 pb-16 sm:pb-20">
      <Link
        href="/"
        className="font-serif text-lg font-medium tracking-tight text-foreground"
      >
        {DATA.name.split(" ")[0]}
        <span className="text-brand">.</span>
      </Link>
      <nav className="flex items-center gap-5 text-sm text-muted-foreground">
        <Link href="/#work" className="ul hover:text-foreground">
          Work
        </Link>
        <Link href="/#projects" className="ul hover:text-foreground">
          Projects
        </Link>
        <Link href="/blogs" className="ul hover:text-foreground">
          Writing
        </Link>
        <ModeToggle />
      </nav>
    </header>
  );
}
