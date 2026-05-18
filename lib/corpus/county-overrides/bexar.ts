import type { CountyOverride } from "./index";

export const bexar: CountyOverride = {
  county: "bexar",
  populated: true,
  courts: [
    "37th District Court",
    "45th District Court",
    "57th District Court",
    "73rd District Court",
    "150th District Court",
    "166th District Court",
    "224th District Court",
    "225th District Court",
    "285th District Court",
    "288th District Court",
    "407th District Court",
    "408th District Court",
    "438th District Court",
  ],
  standingOrders: [
    "Bexar County has a Standing Order Regarding Children, Property, and Conduct of the Parties applicable to all suits affecting the parent-child relationship and divorce filings.",
  ],
  localRules: [
    "Mediation is generally required prior to a contested final hearing.",
    "Some courts require pre-trial conferences before setting contested trials.",
  ],
  efiling: "eFile via eFileTexas.gov.",
  captionNotes:
    "Standard caption: IN THE [number] JUDICIAL DISTRICT COURT / BEXAR COUNTY, TEXAS.",
  source: "https://www.bexar.org/1334/Courts",
};
