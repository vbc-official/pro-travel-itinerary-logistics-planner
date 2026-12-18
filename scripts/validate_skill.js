#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
