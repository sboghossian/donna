import type { CountyOverride } from "./index";

export const travis: CountyOverride = {
  county: "travis",
  populated: true,
  courts: [
    "126th District Court",
    "200th District Court",
    "201st District Court",
    "250th District Court",
    "261st District Court",
    "345th District Court",
    "353rd District Court",
    "419th District Court",
    "459th District Court",
  ],
  standingOrders: [
    "Travis County has a standing order in family-law cases addressing children, property, and conduct of the parties.",
  ],
  localRules: [
    "Travis County uses a family court coordinator system; deadlines are set at the initial scheduling conference.",
    "Mediation is generally required prior to contested final hearings.",
  ],
  efiling: "eFile via eFileTexas.gov.",
  captionNotes:
    "Standard caption: IN THE [number] JUDICIAL DISTRICT COURT / TRAVIS COUNTY, TEXAS.",
  source: "https://www.traviscountytx.gov/district-courts",
};
