
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { linksQuery } from "@/lib/portfolio";
import { useAuth } from "@/hooks/useAuth";
import { useSiteConfig } from "@/hooks/useSiteConfig";

export function SiteShell({ children }: { children: ReactNode }) {
  const { settings, copy, mode, toggleMode } = useSiteConfig();
  const { data: links } = useQuery(linksQuery);
  const { isAdmin } = useAuth();

  const name = settings?.portfolio_name ?? "Portfólio";

  const navigation = (
    <>
      <li>
        <Link
          to="/"
          hash="projetos"
          className="ds-interactive block rounded-md px-ds-sm py-ds-xs hover:bg-secondary hover:text-secondary-foreground"
        >
          {copy.navProjects}
        </Link>
      </li>
      <li>
        <Link
          to="/"
          hash="sobre"
          className="ds-interactive block rounded-md px-ds-sm py-ds-xs hover:bg-secondary hover:text-secondary-foreground"
        >
          {copy.navAbout}
        </Link>
      </li>
      <li>
        <Link
          to="/"
          hash="contato"
          className="ds-interactive block rounded-md px-ds-sm py-ds-xs hover:bg-secondary hover:text-secondary-foreground"
        >
          {copy.navContact}
        </Link>
      </li>
    </>
  );

  const themeButton = (
    <button
      type="button"
      onClick={toggleMode}
      aria-pressed={mode === "dark"}
      aria-label={mode === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
      className="ink-border ds-interactive rounded-full bg-card px-ds-sm py-ds-xs text-xs font-bold"
    >
      {mode === "dark" ? "☀︎ Claro" : "☾ Escuro"}
    </button>
  );

  return (
    <div className="grain min-h-screen bg-background text-foreground">
      <div className="ds-bg-image" aria-hidden="true" />

      <a href="#conteudo" className="skip-link">
        {copy.skipLink}
      </a>

      {/* DESKTOP: FLOATING SIDE NAVIGATION */}
      <aside
        aria-label="Navegação principal"
        className="fixed left-6 top-1/2 z-50 hidden w-60 -translate-y-1/2 rounded-2xl ink-border hard-shadow bg-background/95 p-ds-md backdrop-blur lg:block"
      >
        <nav>
          <Link
            to="/"
            className="mb-ds-lg block break-words font-display text-fluid-xl uppercase tracking-tight"
          >
            {name}
          </Link>

          <ul className="space-y-ds-xs text-fluid-sm font-medium">
            {navigation}
          </ul>

          <div className="my-ds-md border-t-[length:var(--ds-border-width)] border-foreground" />

          {themeButton}
        </nav>
      </aside>

      {/* MOBILE: TOP NAVIGATION */}
      <header className="sticky top-0 z-40 border-b-[length:var(--ds-border-width)] border-foreground bg-background/95 backdrop-blur lg:hidden">
        <nav
          aria-label="Navegação principal"
          className="ds-container flex flex-wrap items-center gap-x-ds-md gap-y-ds-sm py-ds-sm"
        >
          <Link
            to="/"
            className="font-display text-fluid-lg uppercase tracking-tight"
          >
            {name}
          </Link>

          <ul className="ml-auto flex flex-wrap items-center gap-ds-sm text-fluid-sm font-medium">
            {navigation}
            <li>{themeButton}</li>
          </ul>
        </nav>
      </header>

      {/* MAIN CONTENT: NARROWER DESKTOP COLUMN */}
      <main
        id="conteudo"
        className="w-full lg:ml-[18rem] lg:w-auto lg:max-w-[68rem] lg:mr-8"
      >
        {children}
      </main>

      {/* FOOTER ALIGNED WITH MAIN CONTENT */}
      <footer className="mt-ds-3xl border-t-[length:var(--ds-border-width)] border-foreground bg-foreground py-ds-xl text-background lg:ml-[18rem] lg:mr-8">
        <div className="ds-container flex flex-col gap-ds-md sm:flex-row sm:items-end sm:justify-between">
          <p className="font-display text-fluid-xl uppercase">{name}</p>

          <ul className="flex flex-wrap items-center gap-ds-md text-fluid-sm">
            {(links ?? []).map((l) => (
              <li key={l.id}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="underline underline-offset-4"
                >
                  {l.label}
                </a>
              </li>
            ))}

            {isAdmin ? (
              <li>
                <Link
                  to="/admin"
                  className="ink-border hard-shadow-sm ds-interactive inline-block rounded-md bg-secondary px-ds-sm py-ds-xs font-bold text-secondary-foreground"
                >
                  {copy.navAdmin}
                </Link>
              </li>
            ) : null}
          </ul>
        </div>
         <div className="mt-ds-xl flex justify-center">
          <Link
            to="/auth"
            className="text-[10px] tracking-wider text-background/40 transition-colors hover:text-background/80"
         >
            Acesso administrativo
          </Link>
        </div>      </footer>
    </div>
  );
}
