/**
 * TX county overrides. Day 1 we ship populated entries for the 5 largest
 * counties (per product decision #3) and empty placeholders for the rest of
 * the 254. The shape is extensible — contributors can submit PRs adding
 * specifics for any county.
 *
 * Source citations are in each county file. Standing orders and local rules
 * change. Donna always emits a warning if the county is unpopulated.
 */

import { harris } from "./harris";
import { dallas } from "./dallas";
import { bexar } from "./bexar";
import { travis } from "./travis";
import { tarrant } from "./tarrant";
import { ALL_254 } from "./_all-counties";

export interface CountyOverride {
  county: string;
  /** Whether we ship populated local rules for this county. */
  populated: boolean;
  /** The District Courts and/or Associate Judges that hear family law. */
  courts?: string[];
  /** Standing order summaries — verbatim language should be confirmed locally. */
  standingOrders?: string[];
  /** Local-rule procedural notes (e.g. mediation requirement, BIPP, etc.). */
  localRules?: string[];
  /** eFiling notes for the county. */
  efiling?: string;
  /** Caption convention quirks (e.g. "IN THE INTEREST OF" vs "IN RE:" etc.). */
  captionNotes?: string;
  /** Source URL Donna can point the lawyer to. */
  source?: string;
}

const POPULATED: Record<string, CountyOverride> = {
  harris,
  dallas,
  bexar,
  travis,
  tarrant,
};

function emptyEntry(name: string): CountyOverride {
  return {
    county: name,
    populated: false,
  };
}

/** Returns an override for the given county. Always returns an object. */
export function getCountyOverride(countyName: string): CountyOverride {
  const norm = countyName
    .trim()
    .toLowerCase()
    .replace(/\s+county$/, "");
  if (POPULATED[norm]) return POPULATED[norm];
  const match = ALL_254.find((c) => c.toLowerCase() === norm);
  return emptyEntry(match ?? countyName);
}

export const COUNTY_COUNT = ALL_254.length;
export const POPULATED_COUNTIES = Object.keys(POPULATED);
export const ALL_COUNTIES = ALL_254;
