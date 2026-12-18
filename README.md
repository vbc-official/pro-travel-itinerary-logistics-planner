# Planning Friction-Free Business and Personal Travel Itineraries (Lên lịch trình công tác và du lịch cá nhân mượt mà, ít rủi ro)

> **Category / Danh mục:** Career, Productivity & Creator | **Repository:** `vbc-official/pro-travel-itinerary-logistics-planner` | **License:** MIT

- **EN:** Plans resilient, low-stress business and personal travel itineraries with realistic transit buffers, consolidated booking logistics, smart packing checklists, and jet-lag mitigation.
- **VI:** **Lên lịch trình công tác và du lịch cá nhân mượt mà, ít rủi ro** - Hoạch định lịch trình di chuyển công tác và cá nhân gọn nhẹ với khoảng đệm trung chuyển thực tế, đồng bộ hóa thông tin đặt chỗ, checklist hành lý thông minh và giảm lệch múi giờ.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Planning Friction-Free Business and Personal Travel Itineraries** (**Lên lịch trình công tác và du lịch cá nhân mượt mà, ít rủi ro**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Planning a multi-stop business trip, conference week, or international family vacation.
- Organizing scattered flight, hotel, ground transit, and meeting confirmations into one offline-ready master itinerary.
- Minimizing missed connections, over-packed sightseeing schedules, and packing oversights.
- Managing jet lag and work-while-traveling energy across time zones.

**Sample Prompts (EN / VI):**
- *"Use `pro-travel-itinerary-logistics-planner` to execute Planning Friction-Free Business and Personal Travel Itineraries for my current project."*
- *"Áp dụng skill `pro-travel-itinerary-logistics-planner` (Lên lịch trình công tác và du lịch cá nhân mượt mà, ít rủi ro) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Planning Friction-Free Business and Personal Travel Itineraries."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Buffers Prevent Cascades: Build generous transit, customs, and check-in buffers so one 30-minute delay does not ruin the day.
- One Anchor Per Half-Day: For personal trips, plan at most one major anchor activity in the morning and one in the afternoon, leaving room for serendipity.
- Offline-First Resilience: Critical boarding passes, addresses, and emergency contacts must work with zero cell signal.
- Carry-On Discipline: Traveling light eliminates baggage-claim delays and lost-luggage risk on tight trips.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Trip Type, Dates & Destinations** | Business vs. leisure, cities/venues, arrival/departure windows, and group size. |
| **Booked or Target Constraints** | Fixed meeting times, flight/hotel preferences, budget tier, and mobility/dietary needs. |
| **Climate & Dress Code** | Expected weather and required outfits (keynote, client dinners, outdoor hiking). |
| **Connectivity & Tech Needs** | Remote work requirements, eSIM/roaming setup, power adapters, and backup gear. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Trip Type, Dates & Destinations": "<Business vs. leisure, cities/venues, arrival/dep>",
  "Booked or Target Constraints": "<Fixed meeting times, flight/hotel preferences, b>",
  "Climate & Dress Code": "<Expected weather and required outfits (keynote, >",
  "Connectivity & Tech Needs": "<Remote work requirements, eSIM/roaming setup, po>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Build the Master Chronological Itinerary
  - Consolidate all flights, confirmation codes, addresses, transit times, and meetings into a single time-zoned table.
  - Flag any tight connections (<90m domestic, <2.5h international) or back-to-back cross-town meetings.

### Step 2: Optimize Geography, Buffers & Recovery
  - Cluster daily activities or meetings by neighborhood to cut transit time in half.
  - Schedule light arrival-day plans and sunlight/hydration anchors for trips crossing >=3 time zones.

### Step 3: Generate a Modular Packing & Tech Checklist
  - Build a weather- and dress-code-calibrated packing list using a capsule wardrobe approach.
  - Verify passport validity (>=6 months for international), visas/ETAs, travel insurance, and power adapters.

### Step 4: Execute 48-Hour Pre-Departure Readiness
  - Download offline Google Maps, airline apps, and PDF copies of IDs/bookings to phone.
  - Set out-of-office responder, notify bank/cards if needed, and confirm airport transit.

### Step 5: Run Post-Trip Expense & Re-Entry Reset
  - Submit travel receipts and expense reports within 48 hours of returning while details are fresh.
  - Protect a 2-hour re-entry buffer on the first day back to triage email and unpack before diving into meetings.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- 1-3-5 Capsule Packing Rule (for 4-7 day trips): 1 outerwear/blazer, 3 bottoms, 5 tops + modular layers.
- Connection Buffer Rule: Minimum 90 min domestic / 2.5-3 hr international self-transfer.
- Half-Day Anchor Rule: Max 2 scheduled anchors per leisure day; keep 30% of the day unscheduled.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Packing 14 outfits for a 4-day trip and checking a bag for a tight 50-minute layover.
- [!] Scheduling a high-stakes client presentation 90 minutes after a red-eye international arrival.
- [!] Relying on live email search at the airport with spotty roaming to find hotel addresses.
- [!] Cramming 6 museums/landmarks across opposite sides of a city into one exhausting day.

### Verification Checklist
- [ ] Single-page Master Chronological Itinerary (offline-friendly format).
- [ ] Neighborhood-clustered daily plan with transit buffers.
- [ ] Modular packing & tech/documents checklist.
- [ ] 48-hour pre-departure & jet-lag mitigation checklist.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/pro-travel-itinerary-logistics-planner.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\pro-travel-itinerary-logistics-planner` (Windows) or `~/.gemini/config/plugins/pro-travel-itinerary-logistics-planner` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/pro-travel-itinerary-logistics-planner/` into `.agents/skills/pro-travel-itinerary-logistics-planner` or `.claude/skills/pro-travel-itinerary-logistics-planner`.

### Repository Layout / Cấu trúc tệp
```text
pro-travel-itinerary-logistics-planner/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/pro-travel-itinerary-logistics-planner/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
