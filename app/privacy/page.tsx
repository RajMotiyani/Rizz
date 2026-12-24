import type { Metadata } from "next";
import { BUSINESS, Email, LegalPage } from "@/lib/legal";

export const metadata: Metadata = { title: "Privacy Policy · Rizz" };

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        Rizz is run by {BUSINESS} (&quot;we&quot;). This policy explains what we collect when you use Rizz, why, and the
        choices you have. We follow India&apos;s Digital Personal Data Protection Act, 2023.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li><b>Account details:</b> your email address and, if you choose to add it, your mobile number.</li>
        <li><b>How Rizz writes for you:</b> if you choose, your gender (male, female or prefer not to say). It is used only so replies use the right grammar, for example in Hindi.</li>
        <li><b>Usage:</b> when you signed up and last logged in, how many times you logged in, and how many replies you generated.</li>
        <li><b>People you track:</b> if you use &quot;Track a person&quot;, we save the name or nickname you enter, who they are to you (for example friend or colleague) and how to refer to them (he, she or they), short notes Rizz writes about how the chat is going, and the interest scores, so you can see them on any device.</li>
        <li><b>On your device:</b> your theme, music, language and vibe choices are kept in your browser.</li>
      </ul>
      <h2>Your chats and screenshots</h2>
      <p>
        When you ask for replies, the chat text or screenshots you add are sent to Google&apos;s Gemini AI to write the
        replies. <b>Rizz does not store your chats or screenshots.</b> Google processes them under its own terms, and on
        Google&apos;s free service it may use them to improve its products. Please don&apos;t upload chats containing
        things you wouldn&apos;t want shared, such as addresses, ID numbers or bank details.
      </p>
      <h2>Why we use it</h2>
      <ul>
        <li>To log you in (we email you a one-time code).</li>
        <li>To run the app: daily reply limits, the Interest Meter and your saved people.</li>
        <li>To keep Rizz safe and fix problems.</li>
      </ul>
      <p>We don&apos;t sell your data and we don&apos;t use it for advertising.</p>
      <h2>Who helps us run Rizz</h2>
      <ul>
        <li>Vercel (hosting the app)</li>
        <li>Supabase (our database)</li>
        <li>Brevo (sending login emails)</li>
        <li>Google Gemini (writing replies and translations)</li>
      </ul>
      <h2>Cookies</h2>
      <p>We use only the cookies needed to keep you logged in and to apply the daily limits. No advertising or tracking cookies.</p>
      <h2>How long we keep it</h2>
      <p>We keep your account while you use Rizz. If you ask us to delete it, we delete your account and saved people within 30 days.</p>
      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete your data, or withdraw your consent, by emailing <Email />. Use
        &quot;Forget&quot; in the app to delete a tracked person at any time.
      </p>
      <h2>Age</h2>
      <p>Rizz is for people aged 18 and over.</p>
      <h2>Changes</h2>
      <p>If we change this policy, we&apos;ll update the date above. Big changes will be shown in the app.</p>
    </LegalPage>
  );
}
