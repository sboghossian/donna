import type { CountyOverride } from "./index";

export const tarrant: CountyOverride = {
  county: "tarrant",
  populated: true,
  courts: [
    "231st District Court",
    "233rd District Court",
    "322nd District Court",
    "323rd District Court",
    "324th District Court",
    "325th District Court",
    "360th District Court",
  ],
  standingOrders: [
    "Tarrant County has a standing order applicable to divorce and SAPCR filings governing children, property, insurance, and conduct.",
  ],
  localRules: [
    "Tarrant County family courts often appoint amicus or attorney ad litem in contested custody cases.",
    "Mediation is generally required before contested final trial.",
  ],
  efiling: "eFile via eFileTexas.gov.",
  captionNotes:
    "Standard caption: IN THE [number] JUDICIAL DISTRICT COURT / TARRANT COUNTY, TEXAS.",
  source: "https://www.tarrantcounty.com/en/district-courts.html",
};
