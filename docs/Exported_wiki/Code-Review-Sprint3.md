# Code Review

## Code Review Records

- Participants: Xin, Christine, Steven, Rachael, Dennis
- Duration: 2025-05-05 to 2025-05-30
- Number of severe/critical errors: 0  
- Number of medium errors: 2 
- Number of trivial errors: 6  

| Item | Artifact | Location | Severity | Type | Defects Category | Description | Fixed by the author? | Verified by the Moderator? | Reflection |
|------|------|------|------|------|------|------|------|------|------|
| 1    | src/src/views/signup/UserRoleSelect.vue | Line 74                                            | Trivial | Improvement | Documentation Defects | The asset file name 'senstride Icon.svg' contains a space, which might lead to issues in some environments. | No | No | Avoid spaces in file names for better compatibility |
| 2    | src/src/components/graph1.vue | Line 247                                            | Medium| Improvement | Logic Defects | Relying on the last element of the dataset for range values may be fragile if the data order changes. Consider explicitly selecting the correct data point using a reliable property like timestamp or adding error handling | No | No | Don't assume data ordering; use explicit selection criteria |
| 3    | src/src/components/graph1.vue | Line 61-65                                            | Trivial | Improvement | Documentation Defects | Consider extracting the threshold values (35 and 60) into clearly named constants or a configuration object to improve code clarity and maintainability | No | No | Magic numbers should be replaced with named constants|
| 4    | src/src/views/users/tabs/PatientListTab.vue | Line 195                                            | Medium| Improvement | Logic Defects | The condition currently disables all dates before today (including today). If the intention is to disable future dates instead, invert the logic to current > dayjs().endOf('day') | No | No | Clarify business logic requirements before implementation |
| 5    | src/src/views/users/tabs/PatientListTab.vue | Line 105                                            | Trivial | Improvement | Interface Defects | Consider adding an 'aria-label' attribute to the back navigation button to improve accessibility for screen reader users. | No | No | Accessibility should be considered during development|
| 6    | src/src/views/users/tabs/ReportTab.vue | Line 258-262                                            | Trivial | Improvement | Structure Defects | The old printReport code is fully commented out. Consider removing these commented blocks entirely to improve readability and reduce clutter. | No | No | Remove dead code instead of commenting it out|
| 7    | src/src/views/login/LogIn.vue | Line 100                                            | Trivial | Improvement | Check Defects | Consider checking if 'this.username' already contains an '@' symbol to avoid appending a domain to a full email address. | No | No | Validate input before processing to prevent data corruption|
| 8    | src/src/views/signup/PreScreenForm.vue | Line 119                                            | Trivial | Improvement | Structure Defects | The logic to compute unanswered questions is duplicated. Use the existing getUnansweredCount() helper to avoid repetition. | No | No | Reuse existing functions to maintain DRY principle|


## AI-Assisted Review and Team Reflection

We used GitHub Copilot to assist our PR reviews. Copilot helped identify:

- Dead code that had been left behind after refactoring
- Misspelled labels in multiple graph components
- Opportunities to improve accessibility (e.g., missing aria-labels)

**What we accepted**:

- All spelling errors and accessibility suggestions will be fixed in Sprint 3.

**What we ignored**:

- Copilot suggested replacing the entire Fibonacci function with a library call, but we decided to keep our implementation for learning purposes.

**How AI helped us**:

- Saved time by automatically flagging repetitive issues
- Encouraged us to write more descriptive component names
- Ensured consistency across large files without manual scanning
