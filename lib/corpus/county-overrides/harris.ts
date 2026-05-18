import type { CountyOverride } from "./index";

export const harris: CountyOverride = {
  county: "harris",
  populated: true,
  courts: [
    "245th District Court",
    "246th District Court",
    "247th District Court",
    "257th District Court",
    "308th District Court",
    "309th District Court",
    "310th District Court",
    "311th District Court",
    "312th District Court",
  ],
  standingOrders: [
    "Harris County has a county-wide standing order in family-law cases prohibiting either party from disposing of marital property, harassing the other party, or removing the child from the geographic area pending temporary orders.",
  ],
  localRules: [
    "Mediation is generally required before a contested final hearing.",
    "BIPP (Battering Intervention and Prevention Program) referrals are common in protective-order cases.",
  ],
  efiling:
    "eFile via eFileTexas.gov. Filer must include the 'Family' case type. Service via eService where available.",
  captionNotes:
    "Standard caption: IN THE [number] DISTRICT COURT / HARRIS COUNTY, TEXAS.",
  source: "https://www.justex.net/",
};
