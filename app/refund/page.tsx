import type { Metadata } from "next";
import { Email, LegalPage } from "@/lib/legal";

export const metadata: Metadata = { title: "Refund & Cancellation Policy · Rizz" };

export default function Refund() {
  return (
    <LegalPage title="Refund & Cancellation Policy">
      <p><b>Rizz is currently free.</b> We don&apos;t take any payments, so there is nothing to refund today.</p>
      <h2>If we add paid plans</h2>
      <ul>
        <li>You can cancel a subscription at any time. You keep access until the end of the period you paid for, and you won&apos;t be charged again.</li>
        <li>If you were charged twice, or charged but didn&apos;t get access, email us within 7 days and we&apos;ll refund that payment in full.</li>
        <li>Approved refunds go back to your original payment method, usually within 5–7 working days.</li>
      </ul>
      <p>To ask for a refund or cancellation, email <Email /> with the email you use for Rizz.</p>
    </LegalPage>
  );
}
