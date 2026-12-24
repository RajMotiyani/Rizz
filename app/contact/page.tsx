import type { Metadata } from "next";
import { BUSINESS, CONTACT_EMAIL, Email, LegalPage } from "@/lib/legal";

export const metadata: Metadata = { title: "Contact · Rizz" };

export default function Contact() {
  return (
    <LegalPage title="Contact us">
      <p>Questions, feedback, a problem with your account, or a data or refund request? We&apos;re happy to help.</p>
      <ul>
        <li><b>Email:</b> <Email /></li>
        <li><b>Run by:</b> {BUSINESS}</li>
      </ul>
      <p>We usually reply within 2 working days.</p>
      {!CONTACT_EMAIL && <p className="muted">Contact email not set yet.</p>}
    </LegalPage>
  );
}
