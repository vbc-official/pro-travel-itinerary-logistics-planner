#!/usr/bin/env python3
"""Python runner and input validator for pro-travel-itinerary-logistics-planner."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
