#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="498"
SKILL_SLUG="pro-travel-itinerary-logistics-planner"
REPO_URL="https://github.com/vbc-official/pro-travel-itinerary-logistics-planner.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Trip Type, Dates & Destinations" "Business vs. leisure, cities/venues, arrival/departure windows, and group size."
  printf '  - %s: %s\n' "Booked or Target Constraints" "Fixed meeting times, flight/hotel preferences, budget tier, and mobility/dietary needs."
  printf '  - %s: %s\n' "Climate & Dress Code" "Expected weather and required outfits (keynote, client dinners, outdoor hiking)."
  printf '  - %s: %s\n' "Connectivity & Tech Needs" "Remote work requirements, eSIM/roaming setup, power adapters, and backup gear."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Single-page Master Chronological Itinerary (offline-friendly format)."
  printf '%s\n' "2. [ ] Neighborhood-clustered daily plan with transit buffers."
  printf '%s\n' "3. [ ] Modular packing & tech/documents checklist."
  printf '%s\n' "4. [ ] 48-hour pre-departure & jet-lag mitigation checklist."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
