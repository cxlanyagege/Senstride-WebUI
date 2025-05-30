# Sprint 1 Ceremonies

### User Story Map:
https://miro.com/app/board/uXjVIH-05bw=/?share_link_id=549028793106

### Story Point Estimation Standard:
1 point = half working day / roughly 4 hours

## Review & Retrospective

### Sprint Details
- **Sprint Number:** 1
- **Start Date:** 2025-03-03
- **End Date:** 2025-04-06
- **Duration:** Review session 40 minutes
- **Agile Framework:** Scrum

### Attendees
- **Development Team**: He Shen, Zixing Guo, Zeyu Wang, Zhiman Zhang
- **Scrum Master**: Xin Shen
- **Product Owner**: Xin Shen

### Sprint Goal
- Plan for future developments by brainstorming, mapping user stories and illustrating wireframe.


### Completed Work

- Brainstorm detailed user stories with acceptance criteria, workload estimation (story points), dependencies and are checked by both mentor and clients.
- Illustrate wireframe and checked by both mentor and clients.

### Incomplete Work

- NA

### Demonstration
- **What was demonstrated:** detailed user story table, user story map, wireframe.
- **Demo Format:** two demo sessions held, one during mentor meeting, another during industry meeting
- **Feedback received:**
1. Mentor: details regarding UI/UX in the wireframe need to be improved so that it's easier to navigate between pages
2. Clients: user stories are perfect and detailed, but make sure that we prioirtise "demonstration of data" before all other features (see exact user stories in meeting note), and plan our future sprints basing on this idea.

### Stakeholder Feedback
- Positive feedback on user stories as they align perfectly with the clients' expectation
- Positive feedback on the wireframe as it was clear and easily comprehensible
- Suggested minor improvement on the UI (smoother navigation between pages)

### Retrospective Insights
- **What went well:**
  - Client's needs and requirements are well-understood by the team.
  - User stories are very well written, clients are very happy about them and require no changes
  - Wireframe is clear and easily understandable, gives solid insight on the UI/UX of all pages, confirmed by clients.
  - Team members proactively allocated tasks

- **What could be improved:**
  - The wireframe lacks clear navigation elements, right now it needs the user to mmanually navigating back and forth using the return and forward arrow in the browser, make sure in-page navigation are added.

- **Action Items:**
  - Update the UI based on feedback - Assigned to: Xin Shen - Due by: 04-10
  - Allocate task according to Sprint 2 Planning - Assigend to: Xin Shen - Due by: 04-10
  - Start developing!

### Next Steps
- Begin pair programming
  - Xin Shen and Zixing Guo: Landing page, Login and Sign up
  - He Shen, Zhiman Zhang, Zeyu Wang: patient dashboard

### Notes
A very solid start, wonderful planning and brainstorming, glad that clients loved our job, we are more than ready to start the actual development.

## Planning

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
