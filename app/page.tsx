import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-widest text-zinc-500">
          Donna · v0.1 · MIT · Texas Family Law
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">
          Donna does the work you bill for.
        </h1>
        <p className="mt-2 text-xl text-zinc-700">
          Donna handles the work you hate.
        </p>
        <p className="mt-6 max-w-prose text-zinc-600">
          Open-source Texas family-law assistant for solo divorce attorneys and
          small-firm paralegals. Drafts pleadings with TX Family Code citations.
          Walks new client intake. Knows your local rules in Harris, Dallas,
          Bexar, Travis, and Tarrant counties — and flags when she does not for
          the other 249.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          href="/intake"
          className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-400"
        >
          <h2 className="text-lg font-semibold">Start a client intake</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Donna interviews the client through a structured set of questions
            and emits a matter record + UCCJEA flags.
          </p>
        </Link>
        <Link
          href="/draft"
          className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-400"
        >
          <h2 className="text-lg font-semibold">Draft a pleading</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Original Petition for Divorce, Answer, Motion for Temporary Orders,
            SAPCR. TX Family Code cites inline, county overrides applied.
          </p>
        </Link>
      </section>

      <section className="mt-12 rounded-xl border border-zinc-200 bg-zinc-50 p-6">
        <h2 className="text-lg font-semibold">How it works</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-zinc-700">
          <li>Run intake. Donna asks the questions. You answer.</li>
          <li>
            Pick a pleading type. Donna pulls the right TX Family Code sections.
          </li>
          <li>
            Donna applies the county override (Harris / Dallas / Bexar / Travis
            / Tarrant) or warns if your county is unpopulated.
          </li>
          <li>You get a draft. Review. Edit. File.</li>
        </ol>
        <p className="mt-3 text-xs text-zinc-500">
          Donna does not give legal advice and is not a lawyer. The lawyer
          reviewing the output is. Every draft ends with{" "}
          <code className="font-mono">
            // Donna draft — review before filing.
          </code>
        </p>
      </section>

      <footer className="mt-12 border-t border-zinc-200 pt-4 text-xs text-zinc-500">
        Open source · MIT · Forked from{" "}
        <a
          className="underline"
          href="https://github.com/willchen96/mike"
          target="_blank"
          rel="noopener noreferrer"
        >
          Mike
        </a>{" "}
        ·{" "}
        <a
          className="underline"
          href="https://github.com/sboghossian/donna"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </footer>
    </main>
  );
}
