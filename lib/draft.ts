/**
 * Donna's draft orchestrator.
 *
 * Given a matter + pleading type, retrieve relevant TX Family Code sections,
 * apply the county override, generate the scaffold from the appropriate
 * template, and ask Claude (with the Donna draft persona) to fill it in.
 *
 * Falls back to template-only output if no ANTHROPIC_API_KEY is set.
 */
import Anthropic from "@anthropic-ai/sdk";
import { DONNA_DRAFT_PERSONA } from "./donna-persona";
import { retrieve, type FamCodeSection } from "./corpus/tx-family-code";
import {
  getCountyOverride,
  type CountyOverride,
} from "./corpus/county-overrides";
import {
  divorcePetitionScaffold,
  type DivorcePetitionInputs,
} from "./templates/divorce-petition";
import { logger } from "./logger";

const MODEL = "claude-sonnet-4-6";

export type PleadingType =
  | "divorce-petition"
  | "divorce-answer"
  | "motion-temp-orders"
  | "sapcr-petition"
  | "mod-petition";

export interface DraftRequest {
  pleadingType: PleadingType;
  inputs: DivorcePetitionInputs;
  voiceMatchProfile?: string;
}

export interface DraftResult {
  text: string;
  citationsUsed: string[];
  countyNotes: string[];
  warnings: string[];
}

function selectCorpus(req: DraftRequest): FamCodeSection[] {
  if (
    req.pleadingType === "divorce-petition" ||
    req.pleadingType === "divorce-answer"
  ) {
    return retrieve(
      "divorce dissolution insupportability residence venue community property",
      8,
    );
  }
  if (req.pleadingType === "motion-temp-orders") {
    return retrieve("temporary orders conservatorship support possession", 6);
  }
  if (
    req.pleadingType === "sapcr-petition" ||
    req.pleadingType === "mod-petition"
  ) {
    return retrieve(
      "conservatorship best interest possession access modification",
      8,
    );
  }
  return [];
}

function makeClient(): Anthropic | null {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    logger.warn(
      "ANTHROPIC_API_KEY missing — falling back to template-only output",
    );
    return null;
  }
  return new Anthropic({ apiKey: key });
}

function buildScaffold(req: DraftRequest): string {
  if (req.pleadingType === "divorce-petition") {
    return divorcePetitionScaffold(req.inputs);
  }
  return `// Donna: template scaffold not yet implemented for "${req.pleadingType}". Using divorce-petition shape.\n\n${divorcePetitionScaffold(
    req.inputs,
  )}`;
}

function corpusForPrompt(sections: FamCodeSection[]): string {
  return sections
    .map((s) => `[${s.citation}] ${s.heading}\n  ${s.text}`)
    .join("\n\n");
}

function countyForPrompt(override: CountyOverride): string {
  if (!override.populated) {
    return `County: ${override.county} — UNPOPULATED. Emit a warning that Donna does not have local rules loaded for this county.`;
  }
  return [
    `County: ${override.county}`,
    override.courts?.length
      ? `Courts that hear family law: ${override.courts.join("; ")}`
      : "",
    override.standingOrders?.length
      ? `Standing orders: ${override.standingOrders.join(" | ")}`
      : "",
    override.localRules?.length
      ? `Local rules: ${override.localRules.join(" | ")}`
      : "",
    override.captionNotes ? `Caption: ${override.captionNotes}` : "",
    override.efiling ? `eFiling: ${override.efiling}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function draft(req: DraftRequest): Promise<DraftResult> {
  const corpus = selectCorpus(req);
  const county = getCountyOverride(req.inputs.county);
  const scaffold = buildScaffold(req);

  const warnings: string[] = [];
  if (!county.populated) {
    warnings.push(
      `Local rules for ${req.inputs.county} County are not loaded. Confirm standing orders before filing.`,
    );
  }

  const client = makeClient();
  if (!client) {
    return {
      text: scaffold,
      citationsUsed: corpus.map((c) => c.citation),
      countyNotes: [countyForPrompt(county)],
      warnings: [
        ...warnings,
        "ANTHROPIC_API_KEY not set — returned raw template scaffold without Donna's prose pass.",
      ],
    };
  }

  const voice = req.voiceMatchProfile
    ? `\n\nVOICE-MATCH PROFILE FROM PRIOR PLEADINGS:\n${req.voiceMatchProfile}`
    : "";

  const userPrompt = `Draft the following pleading. Use the scaffold as the structural backbone. Adjust language for clarity, add any operative language the corpus supports, and emit a "// Donna notes" block at the end with anything the attorney should verify.

PLEADING TYPE: ${req.pleadingType}

CORPUS (TX Family Code sections you can cite):
${corpusForPrompt(corpus)}

COUNTY CONTEXT:
${countyForPrompt(county)}
${voice}

SCAFFOLD:
${scaffold}`;

  try {
    const resp = await client.messages.create({
      model: MODEL,
      max_tokens: 4096,
      system: DONNA_DRAFT_PERSONA,
      messages: [{ role: "user", content: userPrompt }],
    });
    const text = resp.content
      .map((b) => (b.type === "text" ? b.text : ""))
      .join("")
      .trim();
    return {
      text,
      citationsUsed: corpus.map((c) => c.citation),
      countyNotes: [countyForPrompt(county)],
      warnings,
    };
  } catch (err) {
    logger.error("draft failed", { err: String(err) });
    return {
      text: scaffold,
      citationsUsed: corpus.map((c) => c.citation),
      countyNotes: [countyForPrompt(county)],
      warnings: [
        ...warnings,
        `Claude draft step failed: ${String(err)}. Returned scaffold only.`,
      ],
    };
  }
}
