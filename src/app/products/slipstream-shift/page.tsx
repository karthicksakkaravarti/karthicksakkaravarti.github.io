import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support — Slipstream Shift",
  description: "Game controls, troubleshooting, and contact information for Slipstream Shift on iPhone.",
};

export default function SlipstreamShiftSupport() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <header className="mb-9 border-b border-border pb-8">
        <p className="mb-2 text-sm font-semibold text-primary">Slipstream Shift</p>
        <h1 className="mb-3 text-4xl font-bold tracking-tight">Game support</h1>
        <p className="max-w-xl leading-relaxed text-muted-foreground">
          Slipstream Shift is an offline arcade game for iPhone. Dodge road barriers and pick up rings while
          steering up to five cars.
        </p>
      </header>

      <section className="mb-9" aria-labelledby="how-to-play">
        <h2 id="how-to-play" className="mb-3 text-2xl font-semibold">How to play</h2>
        <ol className="list-decimal space-y-2 pl-5 leading-relaxed">
          <li>Choose one to five cars in the garage and start a run.</li>
          <li>Tap a car&apos;s strip to switch between its two lanes. Each car steers independently.</li>
          <li>Collect every ring and avoid striped barriers. Missing a ring or hitting a barrier ends your run.</li>
        </ol>
      </section>

      <section className="mb-9" aria-labelledby="troubleshooting">
        <h2 id="troubleshooting" className="mb-4 text-2xl font-semibold">Troubleshooting</h2>
        <dl className="space-y-4 leading-relaxed">
          <div>
            <dt className="font-semibold">The game paused after I switched apps.</dt>
            <dd className="mt-1 text-muted-foreground">Return to the game and tap Resume to continue.</dd>
          </div>
          <div>
            <dt className="font-semibold">My personal best changed when I picked a different car count.</dt>
            <dd className="mt-1 text-muted-foreground">Each car count has its own personal best. Select the same car count to see that record.</dd>
          </div>
          <div>
            <dt className="font-semibold">The app will not open or respond.</dt>
            <dd className="mt-1 text-muted-foreground">
              Close and reopen the app, then check for updates. Deleting the app can remove your saved records and preferences.
            </dd>
          </div>
        </dl>
      </section>

      <section className="mb-7 rounded-xl border border-border bg-muted/30 p-5 sm:p-6" aria-labelledby="contact">
        <h2 id="contact" className="mb-2 text-2xl font-semibold">Contact the developer</h2>
        <p className="mb-3 leading-relaxed text-muted-foreground">
          For help or feedback, email Karthick Sakkaravarthi. If something went wrong, include your iPhone model,
          iOS version, and the steps to reproduce the issue.
        </p>
        <a className="break-all font-semibold text-primary underline underline-offset-4" href="mailto:karthicksakkaravarthi@gmail.com?subject=Slipstream%20Shift%20support">
          karthicksakkaravarthi@gmail.com
        </a>
      </section>

      <Link className="text-sm font-semibold text-primary underline underline-offset-4" href="/products/slipstream-shift/privacy-policy/">
        Privacy policy
      </Link>
    </div>
  );
}
