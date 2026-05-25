const projects: { name: string; description: string; url: string }[] = [];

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
          Indie SaaS, built to last.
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

      {projects.length > 0 && (
        <section className="border-t border-zinc-100 px-6 py-20">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-zinc-400 mb-8">
              Products
            </h2>
            <div className="flex flex-col divide-y divide-zinc-100">
              {projects.map((p) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 py-6 transition-colors hover:text-zinc-600"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-semibold text-zinc-900 group-hover:text-zinc-700">
                      {p.name}
                    </span>
                    <span className="text-sm text-zinc-500 leading-relaxed">
                      {p.description}
                    </span>
                  </div>
                  <span className="shrink-0 text-sm font-medium text-zinc-300 transition-colors group-hover:text-zinc-500">
                    Visit →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer className="border-t border-zinc-100 px-6 py-4 text-center">
        <p className="text-xs text-zinc-400">
          &copy; {new Date().getFullYear()} Alex Johnson Software
        </p>
      </footer>
    </main>
  );
}
