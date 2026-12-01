import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { profile, type Entry } from "./data";

// Top header = main pages. Side bar = profile details. No link appears in both (on desktop).
const MAIN = [
  { to: "/", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/publications", label: "Publications" },
  { to: "/achievements", label: "Achievements" },
  { to: "/beyond-research", label: "Beyond Research" },
];

const initials = profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2);

function Avatar() {
  const [failed, setFailed] = useState(false);
  const cls = "h-28 w-28 rounded-full ring-2 ring-accent ring-offset-4";
  return failed ? (
    <div className={`flex items-center justify-center bg-accent font-serif text-4xl text-white ${cls}`}>{initials}</div>
  ) : (
    <img src={profile.photo} alt={`Portrait of ${profile.name}`} referrerPolicy="no-referrer" onError={() => setFailed(true)} className={`object-cover ${cls}`} />
  );
}

const sideLink = ({ isActive }: { isActive: boolean }) =>
  `block rounded-md px-3 py-2 text-sm transition-colors ${isActive ? "bg-tint font-medium text-accent" : "text-slate-600 hover:bg-slate-50 hover:text-ink"}`;
const topLink = ({ isActive }: { isActive: boolean }) =>
  `border-b-2 px-2 py-5 text-sm font-medium transition-colors ${isActive ? "border-accent text-accent" : "border-transparent text-slate-600 hover:text-ink"}`;

function Header({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur lg:pl-72">
      <div className="flex items-center gap-2">
        <button onClick={onMenu} aria-label="Open menu" className="rounded p-2 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-accent lg:hidden">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <Link to="/" className="font-serif text-lg font-semibold lg:hidden">{profile.name}</Link>
      </div>
      <nav aria-label="Main" className="hidden items-center md:flex">
        {MAIN.map((n) => <NavLink key={n.to} to={n.to} end={n.to === "/"} className={topLink}>{n.label}</NavLink>)}
        <a href={profile.cvUrl} className="ml-2 rounded-md bg-accent px-3 py-2 text-sm font-medium text-white hover:bg-emerald-900">CV</a>
      </nav>
    </header>
  );
}

const ICONS: Record<string, ReactNode> = {
  mail: <><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>,
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
  pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  github: <><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></>,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></>,
  scholar: <><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></>,
  orcid: <><circle cx="12" cy="12" r="10" /><path d="M8 8v8M12 8h2a4 4 0 0 1 0 8h-2z" /></>,
  link: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" /></>,
};

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name] ?? ICONS.link}
    </svg>
  );
}

function ContactRow({ icon, label, text, href }: { icon: string; label: string; text: string; href?: string }) {
  const inner = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tint text-accent transition-colors group-hover:bg-accent group-hover:text-white">
        <Icon name={icon} />
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-slate-400">{label}</span>
        <span className="block break-words text-sm font-medium text-slate-700 group-hover:text-accent">{text}</span>
      </span>
    </>
  );
  return href ? (
    <a href={href} className="group flex items-center gap-3">{inner}</a>
  ) : (
    <div className="flex items-center gap-3">{inner}</div>
  );
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col overflow-y-auto border-r border-slate-200 bg-white px-6 py-8 transition-transform lg:translate-x-0 lg:justify-center ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex flex-col items-center text-center">
          <Link to="/" className="flex flex-col items-center">
            <Avatar />
            <span className="mt-5 font-serif text-2xl font-semibold">{profile.name}</span>
          </Link>
          <a href={profile.website} target="_blank" rel="noreferrer" className="mt-1 text-sm text-slate-500 transition-colors hover:text-accent hover:underline">{profile.role}</a>
        </div>

        <div className="mt-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Get in touch</p>
          <ContactRow icon="mail" label="Email" text={`${profile.email}\n${profile.email2}`} />
          <ContactRow icon="phone" label="Phone" text={profile.phone} />
          <ContactRow icon="pin" label="Location" text={profile.location} />
        </div>

        <div className="mt-6 flex justify-center gap-2 border-t border-slate-100 pt-6">
          {Object.entries(profile.links).map(([k, v]) => (
            <a key={k} href={v} target="_blank" rel="noreferrer" aria-label={k} title={k.charAt(0).toUpperCase() + k.slice(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-accent">
              <Icon name={k} />
            </a>
          ))}
        </div>

        {/* Main pages only appear here on small screens, where the top nav is hidden */}
        <nav aria-label="Pages" className="mt-8 border-t border-slate-100 pt-5 md:hidden">
          {MAIN.map((n) => <NavLink key={n.to} to={n.to} end className={sideLink}>{n.label}</NavLink>)}
          <a href={profile.cvUrl} className="mt-3 block rounded-md bg-accent px-3 py-2 text-center text-sm font-medium text-white">Download CV</a>
        </nav>
      </aside>
    </>
  );
}

export function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); setOpen(false); }, [pathname]);
  return (
    <>
      <Header onMenu={() => setOpen(true)} />
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <main className="px-6 pt-16 lg:pl-72">
        <div className="mx-auto min-h-[calc(100vh-8rem)] max-w-3xl py-12"><Outlet /></div>
        <footer className="py-6 text-center text-sm text-slate-400">© {new Date().getFullYear()} {profile.name}</footer>
      </main>
    </>
  );
}

export function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h1 className="mb-8 border-l-4 border-accent pl-4 font-serif text-4xl font-semibold">{title}</h1>
      {children}
    </>
  );
}

export function Timeline({ items, sub = false }: { items: Entry[]; sub?: boolean }) {
  const H = sub ? "h3" : "h2";
  return (
    <ol className="space-y-8 border-l border-emerald-200 pl-6">
      {items.map((e) => (
        <li key={e.title + e.period} className="relative">
          <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <H className="text-lg font-semibold">{e.title}</H>
            <span className="text-sm text-slate-500">{e.period}</span>
          </div>
          <p className="text-accent">{e.org}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          {e.gallery && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {e.gallery.map((g) => (
                <figure key={g.src}>
                  <img src={g.src} alt={g.caption} loading="lazy"
                    onError={(ev) => (ev.currentTarget.style.display = "none")}
                    className="aspect-video w-full rounded-lg border border-slate-200 object-cover" />
                  <figcaption className="mt-1 text-sm text-slate-500">{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
          {e.links && (
            <div className="mt-3 flex flex-wrap gap-2">
              {e.links.map((l) => (
                <a key={l.label} href={l.url} target="_blank" rel="noreferrer"
                  className="rounded-md border border-slate-300 px-3 py-1 text-sm font-medium text-slate-700 transition-colors hover:border-accent hover:text-accent">
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
