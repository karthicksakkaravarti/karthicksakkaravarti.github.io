import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Slipstream Shift",
  description: "How Slipstream Shift handles app data and optional support emails.",
};

export default function SlipstreamShiftPrivacyPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <header className="mb-9 border-b border-border pb-8">
        <Link className="mb-5 inline-block text-sm font-semibold text-primary underline underline-offset-4" href="/products/slipstream-shift/">
          Slipstream Shift support
        </Link>
        <h1 className="mb-3 text-4xl font-bold tracking-tight">Privacy policy</h1>
        <p className="text-sm text-muted-foreground">Effective December 8, 2026</p>
      </header>

      <div className="space-y-8 leading-relaxed">
        <section aria-labelledby="collection">
          <h2 id="collection" className="mb-2 text-2xl font-semibold">Data collection</h2>
          <p>
            Karthick Sakkaravarthi does not collect personal information or gameplay data from Slipstream Shift.
            The game works offline, requires no account, and contains no advertising, tracking, or analytics.
          </p>
        </section>

        <section aria-labelledby="storage">
          <h2 id="storage" className="mb-2 text-2xl font-semibold">Data stored on your iPhone</h2>
          <p>
            Slipstream Shift stores your game preferences, whether you have used the lane controls, and your
            personal best for each car count on your iPhone. The game uses this information to remember your
            settings and records. Slipstream Shift does not send that information to the developer or to third parties.
            You can remove the app&apos;s local data by deleting the app from your iPhone.
          </p>
        </section>

        <section aria-labelledby="support-email">
          <h2 id="support-email" className="mb-2 text-2xl font-semibold">Optional support email</h2>
          <p>
            If you choose to email the developer, your email address and anything you include in the message are
            used to respond and help with your request. This correspondence is separate from the game. To ask a
            privacy question or request deletion of your correspondence, contact{" "}
            <a className="break-all text-primary underline underline-offset-4" href="mailto:karthicksakkaravarthi@gmail.com?subject=Slipstream%20Shift%20privacy">
              karthicksakkaravarthi@gmail.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
