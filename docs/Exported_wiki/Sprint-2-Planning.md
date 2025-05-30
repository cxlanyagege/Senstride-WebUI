### Sprint Details

- **Sprint Number:** 2
- **Start Date:** 2025-04-07
- **End Date:** 2025-05-02
- **Sprint Goal:** Implement homg page features and get hands on patients' dashboard

### Sprint Backlog

| ID  | User Story | Priority | Estimation | Assignee | Status | Reason |
|----|------------|----------|------------|----------|--------|-----------|
| US1 | Login | High| 2 | Xin | Done | Core functionality, relatively simple implementation with existing auth framework |
| US2 | Sign up | High | 4 | Zixing | Done | Essential feature, more complex than login due to validation requirements |
| US 3 | Landing Page | High | 1 | Xin | Done | Entry point for users, simple content with minimal functionality |
| US8 | Patient's data dashboard | High | 7 | Zhiman | Done | Complex UI with multiple data visualisation components and data integration |
| US10 | Patient's overall stability score | High | 2 | He | Done | Algorithm defined by backend, requires minimal UI changes to display |
| US 11 | View patient's critical events | High | 4 | Zeyu | Done | Involves timeline implementation and filtering capabilities |

### Tasks Breakdown

| Task ID | Task Description | Related User Story | Assignee | Estimation | Status |
|---------|------------------|---------------------|----------|------------|--------|
| T1 | Set up folder structure of the repository | NA | He | Half day | Done |
| T2 | Agree on tech stack | NA | Everyone | Half day | Done |
| T3 | Agree on branching strategy | NA | Everyone | Half day | Done |
| T4 | Set up framework | NA | He | One day | Done |
| T5 | Create landing page | US3 | Xin | Half day | Done |
| T6 | Create login form | US1 | Xin | One day | Done |
| T7 | Create user type selection page for sign up | US2 | Zixing | Half day | Done |
| T8 | Create form for each type of sign up | US2 | Zixing | One and a half day | Done |
| T9 | Create scaffold of patients' dashboard | US8 | Zhiman | One day | Done |
| T10 | Add visualisation method to display charts | US9 | Zhiman | Two and a half day | Done |
| T11 | Build profile, logout and stability score | US10 | He | One day | Done |
| T12 | Create visualisation highlighting critical events | US11 | Zeyu | Two days | Done |

### Dependencies & Risks

- **Dependencies:**
  - T1 to T4 must be completed before the development of other tasks, but design on web pages can be done before them.
  - Need to have patient's dashboard (T5) to display summary score (T7)
  - Need to have patient's dashboard (T5) to display critical events (T8)
- **Risks:**
  - Since it's the first sprint, we may encounter technical difficulties since members are not familiar with the technology.

### Sprint Commitments

- Ensure members can learn related technology
- Bug free interaction with all pages
- Flawless translation from data to chart or statistics

### Notes
- Time to learn and explore!!