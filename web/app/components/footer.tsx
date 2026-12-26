import { Github, MailIcon, TwitterIcon } from "lucide-react";

const PAGES = [
  { title: "Today's rates", href: "/" },
  { title: "Rate history", href: "/history" },
];

const CONTACTS = [
  {
    title: "GitHub",
    href: "https://github.com/icep0ps/zimbabwe-bank-rates",
    Icon: Github,
  },
  {
    title: "Twitter",
    href: "https://twitter.com/icepopsfr",
    Icon: TwitterIcon,
  },
  { title: "Email", href: "mailto:tapsmuko@gmail.com", Icon: MailIcon },
];

const linkClass =
  "flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary";

export default function SiteFooter() {
  return (
    <footer className="mt-16 w-full border-t">
      <div className="grid grid-cols-2 gap-8 py-10 md:grid-cols-[2fr_1fr_1fr]">
        <div className="col-span-2 max-w-sm space-y-3 md:col-span-1">
          <p className="text-lg font-bold text-primary">
            Zimbabwe Gold Exchange Rates
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            An open-source platform to stay updated with ZiG bank rates and
            convert between currencies.
          </p>
        </div>
        <nav aria-label="Footer" className="space-y-3">
          <p className="text-sm font-semibold">Explore</p>
          {PAGES.map(({ title, href }) => (
            <a key={href} href={href} className={linkClass}>
              {title}
            </a>
          ))}
        </nav>
        <div className="space-y-3">
          <p className="text-sm font-semibold">Connect</p>
          {CONTACTS.map(({ title, href, Icon }) => (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <Icon className="size-4" aria-hidden />
              {title}
            </a>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-between gap-2 border-t py-5 text-xs text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Zimbabwe Gold Exchange Rates</p>
        <p>Data from the Reserve Bank of Zimbabwe</p>
      </div>
    </footer>
  );
}
