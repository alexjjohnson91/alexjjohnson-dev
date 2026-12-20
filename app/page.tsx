import Image from "next/image";

const appStoreUrl =
  "https://apps.apple.com/us/app/little-ledger-newborn-tracker/id6840245304";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <header className="border-b border-zinc-100 px-6 py-4">
        <span className="text-sm font-semibold tracking-tight text-zinc-900">
          Alex Johnson Software
        </span>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
          Indie software, built to last.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-zinc-500 leading-relaxed">
          I build focused software products that solve real problems. Small team,
          sharp tools, no bloat.
        </p>
        <a
          href="mailto:alexjjohnson91@gmail.com"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Get in touch
        </a>
      </section>

      <section
        aria-labelledby="portfolio-heading"
        className="border-t border-zinc-100 px-6 py-20"
      >
        <div className="mx-auto max-w-4xl">
          <h2
            id="portfolio-heading"
            className="text-2xl font-bold tracking-tight text-zinc-900"
          >
            Portfolio
          </h2>

          <article className="mt-10 grid items-center gap-12 md:grid-cols-2">
            <div>
              <Image
                src="/little-ledger/icon.png"
                alt=""
                width={64}
                height={64}
                className="rounded-2xl border border-zinc-200"
              />
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-zinc-900">
                Little Ledger
              </h3>
              <p className="mt-3 leading-relaxed text-zinc-600">
                A newborn tracker for iPhone. Log feeds, naps, diapers and tummy
                time in a tap, then export a PDF for the pediatrician. Entries
                stay in your own iCloud. Buy once, no subscription.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-medium">
                <a
                  href={appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-zinc-900 px-6 py-3 text-white transition-colors hover:bg-zinc-700"
                >
                  View on the App Store
                </a>
                <a
                  href="https://littleledgerapp.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900"
                >
                  littleledgerapp.net
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/little-ledger/home.jpg"
                alt="Little Ledger home screen with buttons to start a feeding, log a diaper and start a nap"
                width={1320}
                height={2868}
                sizes="(min-width: 768px) 216px, 45vw"
                className="h-auto w-full rounded-3xl border border-zinc-200"
              />
              <Image
                src="/little-ledger/insights.jpg"
                alt="Little Ledger insights screen with daily averages and charts"
                width={1320}
                height={2868}
                sizes="(min-width: 768px) 216px, 45vw"
                className="h-auto w-full rounded-3xl border border-zinc-200"
              />
            </div>
          </article>
        </div>
      </section>

      <footer className="border-t border-zinc-100 px-6 py-4 text-center">
        <p className="text-xs text-zinc-400">
          &copy; {new Date().getFullYear()} Alex Johnson Software
        </p>
      </footer>
    </main>
  );
}
