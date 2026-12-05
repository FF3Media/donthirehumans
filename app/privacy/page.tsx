// DRAFT, NOT LEGAL ADVICE. Needs a lawyer's review before Frank Media takes paying clients (Frank, Dec 5, 2026).
// Keep this page true to what the site does: if a tool is added (analytics, ad pixels, a new email or booking
// provider), update the "Who helps us" and "Cookies" sections in the same change.
// No city or address anywhere on the page (Frank, Dec 5, 2026: not a local brand). Naming the laws is fine.
import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy Policy | Frank Media',
  description: 'What Frank Media collects, why, who helps us handle it, and how to access, correct or delete your information.',
  alternates: { canonical: 'https://frankmedia.co/privacy' },
}

const CONTACT = 'ff@frankmedia.co'

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="December 5, 2026">
      <p>
        This page explains, in plain English, what information Frank Media (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects on frankmedia.co, why we collect it, and what you can do about it.
      </p>

      <h2>What we collect</h2>
      <p>When you ask for your free AI plan, we collect:</p>
      <ul>
        <li>Your name, email address and store website.</li>
        <li>Your monthly online sales range.</li>
        <li>If you choose to answer: your store platform, a competitor you watch, and the task that wastes the most of your time.</li>
      </ul>
      <p>
        When you chat with one of our agents on the site, we keep the messages you type and the details our AI notes
        from them, such as your name, email, platforms and ad spend. We also keep a random ID stored in your browser so
        the agent can pick up the conversation where you left off. Please don&apos;t put sensitive
        personal information in the chat.
      </p>
      <p>
        Like most websites, our hosting provider also records basic technical details when you visit, such as your IP
        address and browser type, to keep the site running and secure.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To research your store and email you your AI plan.</li>
        <li>
          To answer your questions in the chat and follow up on them. We send ourselves a copy of each chat by email,
          and we use AI to pull the key facts about your business from it (such as your name, email, platforms and ad
          spend) and to rate how well we fit your needs, so we can tailor your plan.
        </li>
        <li>If you book a call, to prepare for it.</li>
        <li>
          If you tick the box on our form, to send you occasional emails about running your store with AI. We only add
          you to our email list if you ask. Every email has an unsubscribe link.
        </li>
      </ul>
      <p>We never sell your information, and we don&apos;t share it with anyone for their own marketing.</p>

      <h2>Who helps us</h2>
      <p>We use a few service providers to run the site. They handle your information only to provide their service to us:</p>
      <ul>
        <li><strong>Vercel</strong> hosts the website and stores form and chat data.</li>
        <li><strong>Resend</strong> sends our emails, including your plan.</li>
        <li><strong>Anthropic</strong> provides the AI that writes the chat agents&apos; replies and summarizes chats for us.</li>
        <li><strong>Google</strong> runs our booking calendar, if you book a call.</li>
      </ul>
      <p>
        Some of these providers store data outside Canada, including in the United States, where it may be accessed under
        local law.
      </p>

      <h2>Cookies</h2>
      <p>
        We don&apos;t use advertising or tracking cookies. The site stores the random chat ID mentioned above in your
        browser. You can clear it at any time in your browser settings.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your information only as long as we need it for the purposes above, or until you ask us to delete it.
      </p>

      <h2>Your choices and rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>Show you the information we hold about you.</li>
        <li>Correct anything that&apos;s wrong.</li>
        <li>Delete your information.</li>
        <li>Stop sending you emails. You can also use the unsubscribe link in any email.</li>
      </ul>
      <p>
        Email <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. We&apos;ll reply within 30 days. We may ask you to confirm
        your identity first.
      </p>

      <h2>Canadian privacy law</h2>
      <p>
        We handle personal information under Canada&apos;s Personal Information Protection and Electronic Documents Act
        (PIPEDA). We collect only what we need, use it only for the purposes we told you about, and keep it secure. You
        can withdraw your consent at any time, subject to legal limits. If you&apos;re not satisfied with how we handled a
        privacy request, you can complain to the{' '}
        <a href="https://www.priv.gc.ca" target="_blank" rel="noopener noreferrer">Office of the Privacy Commissioner of Canada</a>.
      </p>

      <h2>California residents</h2>
      <p>
        If you live in California, you have the right to know what personal information we collect and how we use it, to
        ask us to delete or correct it, and to opt out of its sale or sharing. We don&apos;t sell or share personal
        information, and we won&apos;t treat you differently for using these rights. To make a request, email{' '}
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>

      <h2>Children</h2>
      <p>This site is for businesses and isn&apos;t meant for anyone under 16. We don&apos;t knowingly collect their information.</p>

      <h2>Changes to this policy</h2>
      <p>If we change this policy, we&apos;ll update the date at the top of this page.</p>

      <h2>Contact us</h2>
      <p>
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
      </p>
    </LegalPage>
  )
}
