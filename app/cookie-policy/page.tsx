import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { SITE } from "@/lib/data";
import { CATEGORIES, CONSENT_VERSION, COOKIE_TABLE } from "@/lib/consent";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Cookie Policy",
  description: `Which cookies the ${SITE.name} website uses, why, for how long, and how to change your cookie choices at any time.`,
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        crumb="Cookie policy"
        title={
          <>
            Cookie <em className="text-brand-dark">policy</em>
          </>
        }
        sub="What cookies this website uses, and how you stay in control of them."
      />
      <section className="px-5 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto max-w-3xl space-y-10 leading-relaxed text-muted">
          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-ink md:text-3xl">What are cookies?</h2>
            <p>
              Cookies are small text files a website stores in your browser. Some are needed for the site to work; others are
              optional and are only used if you allow them. Allowing optional cookies is not consent to receive marketing
              messages from us.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-ink md:text-3xl">Cookie categories</h2>
            <dl className="space-y-4">
              {CATEGORIES.map((c) => (
                <div key={c.id} className="rounded-2xl bg-white/70 p-5 ring-1 ring-ink/5">
                  <dt className="font-semibold text-ink">{c.label}</dt>
                  <dd className="mt-1">{c.description}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-ink md:text-3xl">Cookies we use</h2>
            <div className="overflow-x-auto rounded-2xl ring-1 ring-ink/10">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead className="bg-cream text-ink">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Cookie</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Purpose</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10 bg-white/70">
                  {COOKIE_TABLE.map((c) => (
                    <tr key={c.name}>
                      <td className="px-4 py-3 font-mono text-xs text-ink">{c.name}</td>
                      <td className="px-4 py-3 capitalize">{c.category}</td>
                      <td className="px-4 py-3">{c.purpose}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{c.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              If you allow functional cookies, the Google Map on our <Link href="/contact" className="text-brand-dark underline underline-offset-2">contact page</Link>{" "}
              loads from Google, which may set its own cookies under Google&apos;s privacy policy.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-ink md:text-3xl">What we store about your choice</h2>
            <p>
              When you choose, we save your cookie preferences on our own server with a random ID, the policy version and the
              date. We don&apos;t store your name, email, IP address or browser details with it.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-ink md:text-3xl">Changing your choice</h2>
            <p>
              You can change or withdraw your consent at any time. It takes effect straight away.
            </p>
            <CookieSettingsButton className="inline-flex min-h-11 items-center rounded-full bg-brand-dark px-6 text-sm font-semibold text-white transition-colors hover:bg-ink" />
          </div>

          <p className="text-sm">
            Policy version {CONSENT_VERSION}. Questions? Email{" "}
            <a href={`mailto:${SITE.email}`} className="text-brand-dark underline underline-offset-2">
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
