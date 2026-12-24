import type { Metadata } from "next";
import { BUSINESS, Email, LegalPage } from "@/lib/legal";

export const metadata: Metadata = { title: "Terms of Use · Rizz" };

export default function Terms() {
  return (
    <LegalPage title="Terms of Use">
      <p>
        These terms are an agreement between you and {BUSINESS}, which runs Rizz. By using Rizz you agree to them.
      </p>
      <h2>Who can use Rizz</h2>
      <p>You must be 18 or older and give a real email address you can access.</p>
      <h2>What Rizz does</h2>
      <p>
        Rizz suggests replies, a read on the conversation and an interest score using AI. Suggestions can be wrong or
        not fit your situation. You decide what to send, and you&apos;re responsible for the messages you send.
      </p>
      <h2>Be respectful</h2>
      <ul>
        <li>Don&apos;t use Rizz to harass, threaten, pressure, deceive or manipulate anyone.</li>
        <li>Respect a no. If someone isn&apos;t interested or asks for space, stop.</li>
        <li>Only upload chats you&apos;re part of, and don&apos;t upload anything illegal.</li>
        <li>Don&apos;t try to break, overload or copy the service.</li>
      </ul>
      <p>We may suspend accounts that break these rules.</p>
      <h2>Free use and limits</h2>
      <p>
        Rizz is currently free, with a daily limit on replies. We may change features, limits or add paid plans. If we
        add paid plans, their price and terms will be shown clearly before you pay.
      </p>
      <h2>No guarantees</h2>
      <p>
        Rizz is provided &quot;as is&quot;. We don&apos;t promise it will always be available or error-free, or that
        any conversation or date will go a particular way. To the extent the law allows, we aren&apos;t liable for
        indirect losses from using Rizz.
      </p>
      <h2>Law</h2>
      <p>These terms are governed by the laws of India.</p>
      <h2>Questions</h2>
      <p>Email <Email />.</p>
    </LegalPage>
  );
}
