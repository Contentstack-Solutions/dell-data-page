import Link from "next/link";
import { homeCopy } from "@/lib/localeTexts";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-100 via-white to-teal-50/40 px-4 py-16 dark:from-zinc-950 dark:via-zinc-900 dark:to-teal-950/30">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {homeCopy.heading}
        </h1>
        <p className="mt-3 text-pretty text-foreground/65">
          {homeCopy.introBeforePath}{" "}
          <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-sm dark:bg-white/10">
            {homeCopy.introPath}
          </code>
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 text-left">
          {homeCopy.formCards.map((f) => (
            <li key={f.slug}>
              <Link
                href={`/forms/${f.slug}`}
                className="group block rounded-xl border border-black/5 bg-white/90 p-5 shadow-sm transition hover:border-teal-500/30 hover:shadow-md dark:border-white/10 dark:bg-zinc-900/90"
              >
                <span className="block font-medium text-foreground group-hover:text-teal-700 dark:group-hover:text-teal-400">
                  {f.title}
                </span>
                <span className="mt-3 block text-sm font-medium text-teal-700 dark:text-teal-400">
                  {homeCopy.openFormCta}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
