import type { CountyOverride } from "./index";

export const dallas: CountyOverride = {
  county: "dallas",
  populated: true,
  courts: [
    "254th District Court",
    "255th District Court",
    "256th District Court",
    "301st District Court",
    "302nd District Court",
    "303rd District Court",
    "330th District Court",
  ],
  standingOrders: [
    "Dallas County has a county-wide standing order in family-law cases (no transfer of assets, no harassment, no removal of child from the county pending hearing).",
  ],
  localRules: [
    "Mediation is typical before final hearing on contested issues.",
    "Some Dallas County family courts require an Inventory and Appraisement before trial under Local Rule.",
  ],
  efiling: "eFile via eFileTexas.gov. Use the Family case category.",
  captionNotes:
    "Standard caption: IN THE [number] JUDICIAL DISTRICT COURT / DALLAS COUNTY, TEXAS.",
  source: "https://www.dallascounty.org/government/courts/",
};
