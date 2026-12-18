import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "498",
  "slug": "pro-travel-itinerary-logistics-planner",
  "title": "Planning Friction-Free Business and Personal Travel Itineraries",
  "description": "Plans resilient, low-stress business and personal travel itineraries with realistic transit buffers, consolidated booking logistics, smart packing checklists, and jet-lag mitigation.",
  "category": "Career, Productivity & Creator",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Trip Type, Dates & Destinations",
      "detail": "Business vs. leisure, cities/venues, arrival/departure windows, and group size."
    },
    {
      "field": "Booked or Target Constraints",
      "detail": "Fixed meeting times, flight/hotel preferences, budget tier, and mobility/dietary needs."
    },
    {
      "field": "Climate & Dress Code",
      "detail": "Expected weather and required outfits (keynote, client dinners, outdoor hiking)."
    },
    {
      "field": "Connectivity & Tech Needs",
      "detail": "Remote work requirements, eSIM/roaming setup, power adapters, and backup gear."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Build the Master Chronological Itinerary",
      "actions": [
        "Consolidate all flights, confirmation codes, addresses, transit times, and meetings into a single time-zoned table.",
        "Flag any tight connections (<90m domestic, <2.5h international) or back-to-back cross-town meetings."
      ]
    },
    {
      "stepTitle": "Optimize Geography, Buffers & Recovery",
      "actions": [
        "Cluster daily activities or meetings by neighborhood to cut transit time in half.",
        "Schedule light arrival-day plans and sunlight/hydration anchors for trips crossing >=3 time zones."
      ]
    },
    {
      "stepTitle": "Generate a Modular Packing & Tech Checklist",
      "actions": [
        "Build a weather- and dress-code-calibrated packing list using a capsule wardrobe approach.",
        "Verify passport validity (>=6 months for international), visas/ETAs, travel insurance, and power adapters."
      ]
    },
    {
      "stepTitle": "Execute 48-Hour Pre-Departure Readiness",
      "actions": [
        "Download offline Google Maps, airline apps, and PDF copies of IDs/bookings to phone.",
        "Set out-of-office responder, notify bank/cards if needed, and confirm airport transit."
      ]
    },
    {
      "stepTitle": "Run Post-Trip Expense & Re-Entry Reset",
      "actions": [
        "Submit travel receipts and expense reports within 48 hours of returning while details are fresh.",
        "Protect a 2-hour re-entry buffer on the first day back to triage email and unpack before diving into meetings."
      ]
    }
  ],
  "rules": [
    "1-3-5 Capsule Packing Rule (for 4-7 day trips): 1 outerwear/blazer, 3 bottoms, 5 tops + modular layers.",
    "Connection Buffer Rule: Minimum 90 min domestic / 2.5-3 hr international self-transfer.",
    "Half-Day Anchor Rule: Max 2 scheduled anchors per leisure day; keep 30% of the day unscheduled."
  ],
  "pitfalls": [
    "Packing 14 outfits for a 4-day trip and checking a bag for a tight 50-minute layover.",
    "Scheduling a high-stakes client presentation 90 minutes after a red-eye international arrival.",
    "Relying on live email search at the airport with spotty roaming to find hotel addresses.",
    "Cramming 6 museums/landmarks across opposite sides of a city into one exhausting day."
  ],
  "checklist": [
    "Single-page Master Chronological Itinerary (offline-friendly format).",
    "Neighborhood-clustered daily plan with transit buffers.",
    "Modular packing & tech/documents checklist.",
    "48-hour pre-departure & jet-lag mitigation checklist."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
