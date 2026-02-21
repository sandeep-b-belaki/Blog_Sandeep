# Mobile QA Test Plan Template
**Sprint:** [Sprint Name / Number]
**Feature(s):** [Feature names]
**QA Engineer:** Sandeep B Belaki

---

## 1. Risk Assessment
| Feature Area | Impact | Likelihood of Failure | Platform Risk | Action Plan |
| :--- | :--- | :--- | :--- | :--- |
| [Feature 1] | High/Med/Low | High/Med/Low | iOS/Android specific | [What are we doing about it] |
| [Feature 2] | High/Med/Low | High/Med/Low | - | [What are we doing about it] |

## 2. Testing Constraints (In / Out of Scope)
* **In Scope:**
  - Feature A functional testing
  - Android & iOS UI validation
  - Network varying tests (3G, 4G, Airplane mode)
* **Out of Scope:**
  - Feature B (Not impacted)
  - Backend API load testing

## 3. Device Testing Matrix
* **Tier 1 (Mandatory Exection):**
  - iOS: iPhone [14 Pro] / iOS [17]
  - Android: Pixel [7] / Android [14]
* **Tier 2 (Sanity Check):**
  - Older iOS, Samsung Galaxy

## 4. Test Strategy
* **Functional Test Approach:**
  - Happy flows.
  - Edge cases (Inputs, invalid states).
* **Interruption Matrix:**
  - Background/Foreground loop.
  - Push Notification while taking action.

## 5. TestRail Execution
* Run Link: [TestRail Run URL]
* Sprint Automation Coverage: [Cypress / Appium branch]

## 6. Sign-off Checklist
- [ ] Requirements cleared & test cases reviewed.
- [ ] Core tickets passed.
- [ ] Bug triage completed (No high priority open).
- [ ] Regression suite executed.

**Notes:**
[Any specific warnings or build numbers]
