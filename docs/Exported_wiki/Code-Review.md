# Code Review

## Code Review Process

1. Choose GitHub Copilot for all PRs code reviews.
2. All GitHub Copilot reviews should be examined by at least one team member.
3. Reviewers should:
    - Respond to Copilot's comments and suggestions promptly.
    - Check for code quality and adherence to guidelines.
    - Ensure the changes are well-tested and do not break existing functionality.
    - Provide constructive feedback.

## Code Review Checklist

| Category                  | Subcategory           | Description                                                                 |
|---------------------------|------------------------|-----------------------------------------------------------------------------|
| Documentation Defects    | Naming                | Defects on the software element names.                                      |
|                           | Comment               | Defects on a code comment.                                                  |
| Visual Representation Defects | Bracket Usage         | Defects on incorrect or missing necessary brackets.                         |
|                           | Indentation           | Defects on incorrect indentation.                                           |
|                           | Long Line             | Defects on a long code statement which cause the readability.              |
| Structure Defects         | Dead Code             | Defects on code statements that do not serve any meaningful purpose.        |
|                           | Duplication           | Defects on duplicate code statements.                                       |
| New Functionality         | Use Standard Method   | Defects on a piece of source code that does not have a single purpose. Defects whether the standardized approach should be used. |
| Resource Defects          | Variable Initialization | Defects on the variables that are uninitialized or incorrectly initialized. |
|                           | Memory Management     | Defects on how program use and manage the memory.                           |
| Check Defects             | Check User Input      | Defects on the validity of user input.                                      |
| Interface Defects         | Parameter             | Defects on incorrect or missing parameters when calling another function or library. |
| Logic Defects             | Compute               | Defects on incorrect logic when the system runs.                            |
|                           | Performance           | Defects on the efficiency of the algorithm.                                 |

## Code Review Records

- Participants: Xin, Christine, Steven, Rachael, Dennis
- Duration: 2025-04-22 to 2025-05-02
- Number of severe/critical errors: 0  
- Number of medium errors: 0  
- Number of trivial errors: 10  

| Item | Artifact | Location | Severity | Type | Defects Category | Description | Fixed by the author? | Verified by the Moderator? |
|------|------|------|------|------|------|------|------|------|
| 1    | src/src/views/patient/dashboard.vue | Line 27                                            | Trivial | Issue | New Functionality| Placeholder text 'user haha' detected in production code. Replace with dynamic binding to display the actual username variable (e.g., {{ username }}) | No | No |
| 2    | src/src/components/LogIn.vue | Line 13                                            | Trivial | Issue | Documentation Defects| The placeholder text contains a typo ('Numebr' should be 'Number') | Yes | Yes |
| 3    | src/src/components/Landing.vue | Line 32                                            | Trivial | Issue | Documentation Defects| The class name 'intro-rigth' appears to be a typo. It should likely be 'intro-right' to maintain consistency | Yes | Yes |
| 4    | src/src/components/ForgotPassword.vue | Line 13                                            | Trivial | Issue | Documentation Defects| The placeholder text contains the same typo as in LogIn.vue ('Numebr' should be 'Number') | Yes | Yes |
| 5    | src/src/views/patient/dashboard.vue | Line 254                                            | Trivial | Improvement | Resource Defects| The background-image URL for the role profile card appears to be identical to the full-name icon. Consider verifying if this is intentional or if a unique icon should be used for the role section | No | No |
| 6    | src/src/components/graph3.vue | Line 70                                            | Trivial | Issue | Documentation Defects| The word 'Environemnt' is misspelled in the x-axis title. It should be corrected to 'Environment' | Yes | Yes |
| 7    | src/src/components/GraphTotalEvents.vue | Line 35                                            | Trivial | Issue | Documentation Defects| The term 'Unenven Ground' is misspelled. It should be corrected to 'Uneven Ground' | Yes | Yes |
| 8    | src/src/components/GraphTotalEvents.vue | Line 36                                            | Trivial | Issue | Documentation Defects| The word 'Stair Clmbling' is misspelled. It should be corrected to 'Stair Climbing' | Yes | Yes |
| 9    | src/src/views/patient/dashboard.vue | Line 15-16                                            | Trivial | Improvement | Documentation Defects| Consider using more descriptive component names instead of 'graph3' and 'graph4', such as 'wetEnvironmentGraph' and 'stairClimbingGraph', to improve code readability and maintainability | No | No |
| 10    | src/src/views/patient/dashboard.vue | Line 231                                            | Trivial | Improvement | Interface Defects| Consider adding an aria-label attribute to the accessibility button to enhance screen reader support | No | No |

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
