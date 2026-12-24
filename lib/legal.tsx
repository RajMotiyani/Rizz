import Link from "next/link";
import type { ReactNode } from "react";

/** Business details shown on the policy pages. Set these in Vercel to change them. */
export const BUSINESS = process.env.BUSINESS_NAME ?? "RIKM Software Pvt. Ltd.";
export const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? process.env.EMAIL_FROM ?? "";
export const UPDATED = "25 December 2026";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="wrap legal">
      <div className="top">
        <Link href="/" className="logo" style={{ textDecoration: "none" }}>
          <span>Rizz</span> ✨
        </Link>
        <Link href="/" className="badge" style={{ textDecoration: "none" }}>← Back to app</Link>
      </div>
      <section className="card">
        <h1>{title}</h1>
        <p className="muted">Last updated: {UPDATED}</p>
        {children}
      </section>
      <LegalLinks />
    </main>
  );
}

export function LegalLinks() {
  return (
    <nav className="legal-links">
      <Link href="/privacy">Privacy</Link>
      <Link href="/terms">Terms</Link>
      <Link href="/refund">Refunds</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
}

export function Email() {
  return CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> : <>the email on our Contact page</>;
}
