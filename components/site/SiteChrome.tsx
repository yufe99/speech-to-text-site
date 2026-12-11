"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { siteConfig, type SiteConfig } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";

/**
 * Shipsite chrome: header, footer, skip link. Rendered by every page via
 * the registry's wrapper so chrome is identical site-wide.
 *
 * The header strip is config.nav and the brand is config.brandName painted
 * with config.brandLogo (an <img className="brand-logo">) when the config
 * carries one. aria-current comes from usePathname, so a page never has to
 * pass currentPath — the optional prop still wins when a caller knows
 * better (FrozenCopy and NativeToolHome compile against this signature).
 *
 * The site launches free first: free use needs no account and is kept on
 * the visitor's device, so the chrome carries no Sign in control and no
 * checkout control. The pricing page alone names the paid plans; a later
 * change turns sign-in and payments on.
 */
export function SiteHeader({ config, currentPath }: { config: SiteConfig; currentPath?: string }) {
  const s = uiStringsFor("en");
  const pathname = usePathname();
  const here = currentPath ?? pathname;
  const navLinks = (config.nav ?? []).map((item) => (
    <Link key={item.href} href={item.href} aria-current={here === item.href ? "page" : undefined}>
      {item.label}
    </Link>
  ));
  return (
    <header className="site-header">
      <Link href="/" className="site-brand" aria-label={`${config.brandName} — home`}>
        {config.brandLogo ? <img className="brand-logo" src={config.brandLogo} alt="" /> : null}
        <span className="site-brand-name">{config.brandName}</span>
      </Link>
      <nav className="site-nav" aria-label={s.navLabel}>
        {navLinks}
      </nav>
    </header>
  );
}

export function SiteFooter({ config = siteConfig }: { config?: SiteConfig }) {
  const s = uiStringsFor("en");
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <p className="site-footer-tagline">{config.description}</p>
          <p className="site-footer-copy">© {year} {config.brandName}. {s.rights}</p>
        </div>
        {(config.footerGroups ?? []).map((group) => (
          <nav key={group.title} className="site-footer-group" aria-label={group.title}>
            <h3 className="site-footer-group-title">{group.title}</h3>
            <ul>
              {group.links.map((link) => (
                <li key={`${group.title}-${link.href}`}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      {(config.footerNote ?? "") ? (
        <p className="site-footer-note">{config.footerNote}</p>
      ) : null}
    </footer>
  );
}

export function SiteChrome({ children }: { children: ReactNode }) {
  const s = uiStringsFor("en");
  return (
    <>
      <a href="#main" className="skip-link">{s.skipLink}</a>
      <SiteHeader config={siteConfig} />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
