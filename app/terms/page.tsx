// DRAFT, NOT LEGAL ADVICE. Needs a lawyer's review before Frank Media takes paying clients (Frank, Dec 5, 2026).
import type { Metadata } from 'next'
import LegalPage from '@/components/LegalPage'

export const metadata: Metadata = {
  title: 'Terms of Use | Frank Media',
  description: 'The terms for using frankmedia.co and the free AI plan.',
  alternates: { canonical: 'https://frankmedia.co/terms' },
}

const CONTACT = 'ff@frankmedia.co'

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="December 5, 2026">
      <p>
        These terms cover your use of frankmedia.co, run by Frank Media of Ottawa, Ontario, Canada. By using the site, you
        agree to them.
      </p>

      <h2>The free AI plan</h2>
      <p>
        Your free AI plan is general guidance based on the information you give us and what we can see publicly about
        your store. It isn&apos;t a promise of results. Results depend on many things outside our control, and you decide
        what to act on.
      </p>

      <h2>The chat agents</h2>
      <p>
        The agents you can chat with on this site are AI. Their answers can be incomplete or wrong. Check anything
        important before you rely on it.
      </p>

      <h2>Site content</h2>
      <p>
        The content on this site is provided as is, without warranties of any kind. We work to keep it accurate, but we
        don&apos;t guarantee it is complete or current. The text, design and images belong to Frank Media unless we say
        otherwise. You may not copy them for commercial use without our permission.
      </p>
      <p>Links to other websites are for convenience. We aren&apos;t responsible for their content.</p>

      <h2>Limits on our liability</h2>
      <p>
        To the extent the law allows, Frank Media isn&apos;t liable for any loss that comes from using this site, the free
        plan or the chat agents.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply there.
      </p>

      <h2>Changes to these terms</h2>
      <p>If we change these terms, we&apos;ll update the date at the top of this page.</p>

      <h2>Contact us</h2>
      <p>
        Frank Media, Ottawa, Ontario, Canada
        <br />
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
      </p>
    </LegalPage>
  )
}
