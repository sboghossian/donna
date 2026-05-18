"use client";

import { useState } from "react";
import Link from "next/link";
import { POPULATED_COUNTIES } from "@/lib/corpus/county-overrides";
import type { PleadingType } from "@/lib/draft";

interface DraftResponse {
  text: string;
  citationsUsed: string[];
  countyNotes: string[];
  warnings: string[];
}

const PLEADING_TYPES: Array<{ value: PleadingType; label: string }> = [
  { value: "divorce-petition", label: "Original Petition for Divorce" },
  { value: "divorce-answer", label: "Respondent's Original Answer" },
  { value: "motion-temp-orders", label: "Motion for Temporary Orders" },
  { value: "sapcr-petition", label: "SAPCR — Original Petition" },
  { value: "mod-petition", label: "Petition to Modify (custody / support)" },
];

export default function DraftPage() {
  const [pleadingType, setPleadingType] =
    useState<PleadingType>("divorce-petition");
  const [county, setCounty] = useState("harris");
  const [petitionerName, setPetitionerName] = useState("");
  const [petitionerDob, setPetitionerDob] = useState("");
  const [respondentName, setRespondentName] = useState("");
  const [respondentLastKnownAddress, setRespondentLastKnownAddress] =
    useState("");
  const [marriageDate, setMarriageDate] = useState("");
  const [separationDate, setSeparationDate] = useState("");
  const [hasChildren, setHasChildren] = useState(false);
  const [groundsForDivorce, setGroundsForDivorce] = useState<
    "insupportability" | "cruelty" | "adultery" | "abandonment"
  >("insupportability");
  const [attorneyName, setAttorneyName] = useState("");
  const [attorneyBarNo, setAttorneyBarNo] = useState("");
  const [attorneyFirm, setAttorneyFirm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DraftResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function draft() {
    if (!petitionerName.trim() || !respondentName.trim() || !county.trim()) {
      setError("Petitioner, Respondent, and County are required.");
      return;
    }
    setError(null);
    setIsLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pleadingType,
          inputs: {
            county,
            petitionerName,
            petitionerDob: petitionerDob || undefined,
            respondentName,
            respondentLastKnownAddress: respondentLastKnownAddress || undefined,
            marriageDate: marriageDate || undefined,
            separationDate: separationDate || undefined,
            hasChildren,
            groundsForDivorce,
            reliefRequested: [],
            attorneyName: attorneyName || undefined,
            attorneyBarNo: attorneyBarNo || undefined,
            attorneyFirm: attorneyFirm || undefined,
          },
        }),
      });
      const data = (await res.json()) as DraftResponse & { error?: string };
      if (!res.ok) {
        setError(data.error ?? `HTTP ${res.status}`);
        return;
      }
      setResult(data);
    } catch (err) {
      setError(String(err));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <header className="mb-6 flex items-center justify-between">
        <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-900">
          ← Back
        </Link>
        <h1 className="text-lg font-semibold">Donna · Draft a pleading</h1>
        <Link
          href="/intake"
          className="text-sm text-zinc-500 hover:text-zinc-900"
        >
          ← Intake
        </Link>
      </header>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="flex flex-col text-sm">
            <span className="mb-1 text-zinc-700">Pleading type</span>
            <select
              className="rounded border border-zinc-300 px-2 py-1.5"
              value={pleadingType}
              onChange={(e) => setPleadingType(e.target.value as PleadingType)}
            >
              {PLEADING_TYPES.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col text-sm">
            <span className="mb-1 text-zinc-700">County</span>
            <input
              className="rounded border border-zinc-300 px-2 py-1.5"
              value={county}
              onChange={(e) => setCounty(e.target.value)}
              list="counties"
              placeholder="harris"
            />
            <datalist id="counties">
              {POPULATED_COUNTIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </label>
          <label className="flex flex-col text-sm">
            <span className="mb-1 text-zinc-700">
              Petitioner full legal name
            </span>
            <input
              className="rounded border border-zinc-300 px-2 py-1.5"
              value={petitionerName}
              onChange={(e) => setPetitionerName(e.target.value)}
            />
          </label>
          <label className="flex flex-col text-sm">
            <span className="mb-1 text-zinc-700">
              Petitioner DOB (optional)
            </span>
            <input
              className="rounded border border-zinc-300 px-2 py-1.5"
              value={petitionerDob}
              onChange={(e) => setPetitionerDob(e.target.value)}
              placeholder="YYYY-MM-DD"
            />
          </label>
          <label className="flex flex-col text-sm">
            <span className="mb-1 text-zinc-700">
              Respondent full legal name
            </span>
            <input
              className="rounded border border-zinc-300 px-2 py-1.5"
              value={respondentName}
              onChange={(e) => setRespondentName(e.target.value)}
            />
          </label>
          <label className="flex flex-col text-sm">
            <span className="mb-1 text-zinc-700">
              Respondent last known address
            </span>
            <input
              className="rounded border border-zinc-300 px-2 py-1.5"
              value={respondentLastKnownAddress}
              onChange={(e) => setRespondentLastKnownAddress(e.target.value)}
            />
          </label>
          <label className="flex flex-col text-sm">
            <span className="mb-1 text-zinc-700">Marriage date</span>
            <input
              className="rounded border border-zinc-300 px-2 py-1.5"
              value={marriageDate}
              onChange={(e) => setMarriageDate(e.target.value)}
              placeholder="YYYY-MM-DD"
            />
          </label>
          <label className="flex flex-col text-sm">
            <span className="mb-1 text-zinc-700">Separation date</span>
            <input
              className="rounded border border-zinc-300 px-2 py-1.5"
              value={separationDate}
              onChange={(e) => setSeparationDate(e.target.value)}
              placeholder="YYYY-MM-DD"
            />
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={hasChildren}
              onChange={(e) => setHasChildren(e.target.checked)}
            />
            <span className="text-zinc-700">Children of the marriage</span>
          </label>
          <label className="flex flex-col text-sm">
            <span className="mb-1 text-zinc-700">Grounds</span>
            <select
              className="rounded border border-zinc-300 px-2 py-1.5"
              value={groundsForDivorce}
              onChange={(e) =>
                setGroundsForDivorce(
                  e.target.value as
                    | "insupportability"
                    | "cruelty"
                    | "adultery"
                    | "abandonment",
                )
              }
            >
              <option value="insupportability">
                Insupportability (no-fault)
              </option>
              <option value="cruelty">Cruelty</option>
              <option value="adultery">Adultery</option>
              <option value="abandonment">Abandonment</option>
            </select>
          </label>
          <label className="flex flex-col text-sm">
            <span className="mb-1 text-zinc-700">Attorney name</span>
            <input
              className="rounded border border-zinc-300 px-2 py-1.5"
              value={attorneyName}
              onChange={(e) => setAttorneyName(e.target.value)}
            />
          </label>
          <label className="flex flex-col text-sm">
            <span className="mb-1 text-zinc-700">Bar No.</span>
            <input
              className="rounded border border-zinc-300 px-2 py-1.5"
              value={attorneyBarNo}
              onChange={(e) => setAttorneyBarNo(e.target.value)}
            />
          </label>
          <label className="flex flex-col text-sm md:col-span-2">
            <span className="mb-1 text-zinc-700">Firm</span>
            <input
              className="rounded border border-zinc-300 px-2 py-1.5"
              value={attorneyFirm}
              onChange={(e) => setAttorneyFirm(e.target.value)}
            />
          </label>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-zinc-500">
            Donna will warn if your county is unpopulated. The 5 populated:{" "}
            {POPULATED_COUNTIES.join(", ")}.
          </p>
          <button
            type="button"
            onClick={draft}
            disabled={isLoading}
            className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:bg-zinc-400"
          >
            {isLoading ? "Drafting…" : "Draft"}
          </button>
        </div>

        {error && (
          <div className="mt-3 rounded border border-rose-300 bg-rose-50 px-3 py-2 text-sm text-rose-800">
            {error}
          </div>
        )}
      </section>

      {result && (
        <section className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          {result.warnings.length > 0 && (
            <div className="mb-4 rounded border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
              <strong>Donna&apos;s warnings:</strong>
              <ul className="mt-1 list-disc pl-5">
                {result.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          )}
          <h2 className="text-base font-semibold">Draft</h2>
          <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded bg-zinc-50 p-4 font-mono text-sm leading-6 text-zinc-800">
            {result.text}
          </pre>
          <div className="mt-3 text-xs text-zinc-500">
            Citations referenced: {result.citationsUsed.join(", ") || "(none)"}.
          </div>
          <div className="mt-3">
            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(result.text)}
              className="rounded bg-zinc-900 px-3 py-1.5 text-sm text-white"
            >
              Copy draft
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
