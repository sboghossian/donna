/**
 * Original Petition for Divorce — TX Family Code Chapter 6.
 *
 * This is a structural scaffold, not boilerplate. Donna fills in the
 * matter-specific facts and citations.
 */

export interface DivorcePetitionInputs {
  county: string;
  petitionerName: string;
  petitionerDob?: string;
  respondentName: string;
  respondentLastKnownAddress?: string;
  marriageDate?: string;
  separationDate?: string;
  hasChildren: boolean;
  children?: Array<{ name: string; dob: string; currentResidence?: string }>;
  groundsForDivorce:
    | "insupportability"
    | "cruelty"
    | "adultery"
    | "abandonment";
  reliefRequested: string[];
  attorneyName?: string;
  attorneyBarNo?: string;
  attorneyFirm?: string;
}

export function divorcePetitionScaffold(inputs: DivorcePetitionInputs): string {
  const countyUpper = inputs.county.toUpperCase();
  const children =
    inputs.hasChildren && inputs.children
      ? inputs.children
          .map(
            (c, i) =>
              `   ${i + 1}. ${c.name}, born ${c.dob}${c.currentResidence ? `, currently residing at ${c.currentResidence}` : ""}.`,
          )
          .join("\n")
      : "There are no children of the marriage now under 18 or otherwise entitled to support.";
  const relief =
    inputs.reliefRequested.length > 0
      ? inputs.reliefRequested
          .map((r, i) => `   ${String.fromCharCode(97 + i)}. ${r}`)
          .join("\n")
      : "   a. Dissolution of the marriage;\n   b. Just and right division of the community estate;\n   c. Costs of court;\n   d. Any further relief to which Petitioner may be justly entitled.";

  return `IN THE [DISTRICT/JUDICIAL] COURT
                  OF ${countyUpper} COUNTY, TEXAS

IN THE MATTER OF                       §
THE MARRIAGE OF                        §       CAUSE NO. ____________________
                                       §
${inputs.petitionerName.toUpperCase()},     §
       Petitioner,                     §
                                       §
v.                                     §
                                       §
${inputs.respondentName.toUpperCase()},     §
       Respondent.                     §

================================================================================
                  ORIGINAL PETITION FOR DIVORCE
================================================================================

TO THE HONORABLE JUDGE OF SAID COURT:

   1. DISCOVERY CONTROL PLAN. Discovery in this case is intended to be
      conducted under Level 2 of Rule 190, Texas Rules of Civil Procedure.

   2. PARTIES.
      Petitioner is ${inputs.petitionerName}${inputs.petitionerDob ? `, date of birth ${inputs.petitionerDob}` : ""}.
      Respondent is ${inputs.respondentName}${inputs.respondentLastKnownAddress ? `, whose last known address is ${inputs.respondentLastKnownAddress}` : ""}.

   3. RESIDENCE / VENUE. Petitioner has been a domiciliary of Texas for the
      preceding six-month period and a resident of ${inputs.county} County for the
      preceding ninety-day period, as required by TEX. FAM. CODE § 6.301.
      Venue is proper in ${inputs.county} County.

   4. DATES OF MARRIAGE AND SEPARATION.
      Petitioner and Respondent were married on or about ${inputs.marriageDate ?? "[DATE]"} and
      ceased to live together as spouses on or about ${inputs.separationDate ?? "[DATE]"}.

   5. GROUNDS FOR DIVORCE. The marriage has become insupportable because of
      discord or conflict of personalities that destroys the legitimate ends
      of the marital relationship and prevents any reasonable expectation of
      reconciliation. TEX. FAM. CODE § 6.001.${
        inputs.groundsForDivorce !== "insupportability"
          ? `
      In the alternative, Petitioner seeks divorce on the additional ground
      of ${inputs.groundsForDivorce} under TEX. FAM. CODE § 6.00${
        inputs.groundsForDivorce === "cruelty"
          ? "2"
          : inputs.groundsForDivorce === "adultery"
            ? "3"
            : "5"
      }.`
          : ""
      }

   6. CHILDREN OF THE MARRIAGE.
${children}

   7. SUIT AFFECTING THE PARENT-CHILD RELATIONSHIP.${
     inputs.hasChildren
       ? `
      Petitioner requests the Court make such orders as are in the best
      interest of the children regarding conservatorship, possession, access,
      and support, consistent with TEX. FAM. CODE Chs. 153 and 154.`
       : `
      No SAPCR is requested because there are no children of the marriage.`
   }

   8. ESTATE OF THE PARTIES. Petitioner believes that the parties have
      acquired community property during the marriage. Petitioner requests the
      Court divide the community estate of the parties in a manner the Court
      deems just and right, having due regard for the rights of each party,
      consistent with TEX. FAM. CODE § 7.001.

   9. PRAYER. Petitioner prays that the Court:
${relief}

Respectfully submitted,

${inputs.attorneyName ?? "[ATTORNEY NAME]"}
${inputs.attorneyFirm ?? "[FIRM]"}
State Bar No. ${inputs.attorneyBarNo ?? "[BAR NO.]"}
[Address]
[Telephone] / [Email]
ATTORNEY FOR PETITIONER

// Donna draft — review before filing.
`;
}
