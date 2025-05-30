# Sprint 2 Ceremonies

## Review & Retrospective

### Sprint Details
- **Sprint Number:** 2
- **Start Date:** 2025-04-07
- **End Date:** 2025-05-02
- **Duration:** 45 minutes
- **Agile Framework:** Scrum

### Attendees
- **Development Team:** He Shen, Zhiman Zhang, Zeyu Wang, Zixing Guo, Xin Shen
- **Scrum Master:** Xin Shen
- **Product Owner:** Xin Shen
- **Stakeholders:** Product management team, Development team

### Sprint Goal
- Develop features with the highest priority: main page, login/sign up and patient dashboard. 

### Completed Work
| ID  | User Story | Status | Notes |
|----|------------|----------|------------|
| US1 | Login | High| 2 | Xin | Done |
| US2 | Sign up | High | 4 | Zixing | Done |
| US 3 | Landing Page | High | 1 | Xin | Done |
| US8 | Patient's data dashboard | High | 7 | Zhiman | Done |
| US10 | Patient's overall stability score | High | 2 | He | Done |
| US 11 | View patient's critical events | High | 4 | Zeyu | Done |

We completed all the committed user stories based on the original sprint goal. However, after delivery, the client provided new feedback that changes the direction slightly. We've added those updates to the backlog for future consideration.

### Incomplete Work

- na

### Demonstration
- **What was demonstrated:** 
  - Landing page that integrates everything
  - Well-organised sign up and log in pages, with form details verified by clients.
  - Patient's dashboard with clear and comprehensible visualisation and summarisation.
  - Clearly listed patient profile.
- **Demo Format:** Zoom meeting live demo with clients
- **Feedback received:**
(Detailed feedback in industry meeting section)
  - UI: make sure it's consistent. Larger contrast in colour, less overwhelming information.
  - Sign up: less information in the sign up form, users enter more details once sign up.
  - Patient dashboard: remove graphs on the first page, replace with summary
  - Patient dashboard: add a summary bar at the top, once opened, we can see videos of critical events
  - Patient profile: replace with a pre-screening assessment form

### Sprint Metrics & Insights
- **Velocity:** 20 story points
- **Burndown Chart Analysis:** The development progress flowed smoothly with no major blockers. However, we did encounter difficulty setting up Zixing’s GitHub authentication. As a result, her work was integrated later than its actual completion. Fortunately, the issue was resolved quickly and did not affect testing or delivery.

- **Quality Metrics:** 
  - **Bugs found:** 
    - 1 minor issue related to preconfigured CSS affecting the overall UI design, fixed.
    - 1 major bug caused by incorrect merging of sign up function to the main branch, fixed.

  - **Test coverage:** 
    - No automated testing was implemented in this sprint due to the absence of a completed backend. As the project is currently frontend-focused, manual 
      testing was conducted to verify UI components and interactions.
    - Estimated 90–95% of key user flows manually verified.

### Stakeholder Feedback
- Clients expressed high satisfaction with our understanding and realisation of their requirement, noted that the results exceeded their expectations.
- Very well planned delivery of features according to previous feedback on tasks priority.
- Clients reported that the main page of the patient dashboard is a little overwhelming right now, further adjustments are needed, see meeting note.

### Marker Feedback
Based on the feedback received form Sprint 1, we have implemented the following improvements:
- Added a "reason" column to our sprint backlog providing "why + effort + priority justification" for each user story
- Restructured the Wiki by renaming "Sprint Ceremonies" to "Sprint 1 Ceremonies" and adding a "Sprint 2 Ceremonies" section
- Added the missing Functional and Non-functional Requirements pages to the Wiki
- Cleaned up our submission by removing unnecessary meeting notes from the ZIP file

These changes directly address the feedback about needing clearer explanations for user story estimations and priorities while improving our overall documentation organization.

### Retrospective Insights
- **What went well:**
  - We successfully analyzed, broke down, and understood the clients' need, and realised it to a interactive and well designed webpage.
  - All tasks are completed with no delay.
  - Good communication between teams, members maintained transparency of progress throughout the whole time, actively participated in meetings, and responsive to messages in the group chat.

- **What could be improved:**
  - Due to issues with the ChatGPT-based code reviewer, no automated code reviews were available for majority of the sprint. Moving forward, we plan to either restore this tool or seek alternative code review practices.
  - Align consistency of UI style
  - Given a visualised webpage, clients now have a clearer picture of their desired website. Since this Sprint, it will be better for members to use a wireframe as a prototype to consult the clients, ask for confirmation before proceeding to development.

- **Action Items:**
  - Make adjustment according to their feedback - **Assigned to:** Everyone - **Due by:** 2025-05-02.
  - Start developing new features according to the plan - **Assigned to:** Everyone
  - Reach out to teaching team about code reviewing - **Assigned to:** He - **Due by:** 2025-05-01

### Next Steps
- Scrum Master runs a planning session for Sprint 3 with members.
- Adjust current products according to new feedbacks received.
- Once tasks are assigned, start developing for Sprint 3.

### Notes
- Overall, this sprint demonstrated strong execution, increasing team confidence and client trust. Future sprints will focus on refinement and completing remaining functionality.

# Planning

### Sprint Details

- **Sprint Number:** 3
- **Start Date:** 2025-04-07
- **End Date:** 2025-05-02
- **Sprint Goal:** Fix previous work according to feedback, develop admin and clinician's view

### Sprint Backlog

| ID  | User Story | Priority | Estimation | Assignee | Status | Reason |
|----|------------|----------|------------|----------|--------|--------|
| US26 | Post register questionnaire | High| 3 | Xin | Done | Requirement from client; Also when new user register for the application, there might be a cold start problem where no data or stats are shown in the dashboard, so a questionnaire for their health condition is necessary to avoid such problem
| US15 | Users statistics summary | High | 4 | Zhiman | In progress | Base functionality of the admin dashboard (app), needs to see a list of users'information
| US16 | Individual user statistics | High | 2 | Zeyu | In progress | Details of the user, base functionality of admin dashboard
| US17 | Filtering users | High | 2 | Zeyu | In progress | If too many users in the system, admin requires a filter option to locate the critical patients or patients with high risk; otherwise very time-consuming and inefficient 
| US21 | View geographical map showing critical events | Medium | 6 | Xin | In Progress | Medium as it act as an additional requirement from the client, however still useful as admin can make adjustments based on the location, might be helpful in mitigating the risk
| US4 |  View multi-patient dashboard with fall risk levels | High | 3 | He | In Progress | Useful but not required by client, base functionality of the clinician dashboard (app), needs to see a list of users'information
| US5 | View short video clips of critical gait events | High | 2 | He | In Progress | User needs to be able to see the event they had before so they have a likelihood of avoiding such events next time, still the basic requirement from the client
| US6 | Add and Review Clinician Notes | Medium | 4 | Zixing | In Progress | Useful but not required by client, clinician can add note to each patient and review on their stats, act as a reminder for clinician/admin

### Tasks Breakdown

| Task ID | Task Description | Related User Story | Assignee | Estimation | Status |
|---------|------------------|---------------------|----------|------------|--------|
| T1 | Change authentication to OAuth | US1 | Zixing | Half Day | In progress
| T2 | Adjust sign up form according to feedback | US2 | Zixing | Half day | In progress |
| T3 | Pre-assessment form after sign up form | US26 | Xin | One day | Done |
| T4 | Align UI style according to the logo | NA | Everyone | Half day | In Progress |
| T5 | Add list of events on patients dashboard | US8 | Zixing Guo | One and Half day | In progress |
| T6 | Create a more summarised and simplified view of graphs | US3 | Zeyu & Zhiman |  | In Progress |
| T7 | Remove redundant information in profile | US8 | He | Half day | In Progress |
| T8 | Secondary view for graphs | US8 | He | One day | In Progress |
| T8 | Admin and Clinician filtering page (main page of their dashboard) | US1 | He | One day | In progress |
| T9 | Map - Now avaliable for both Admin and Clinician | US21 | Xin | Three days | In Progress |
| T10 | Admin and Clinician's note taking part | Zixing Guo | US6 | Two days  | In Progress |
| T11| Think of if we should differentiate the sidebar between pc view and mobile view | NA | Zeyu | Half day | In Progress |
|T112| Reach out to the teaching team regarding code reviewer | He | Half day | Done |

### Dependencies & Risks

- **Dependencies:**
  - T1,2,4,5 & 6 are adjusting current work according to feedbacks.
  - Webpage for T2 can be coded independently, but routing can only be configured once T1 is completed.
  - Webpage for T8 can be coded independently, but integration with the whole website needs T7.
- **Risks:**
  - Technology blocker
  - As we approach the end of the semester, members are busier, might be difficult to schedule frequent meetings.


### Sprint Commitments

- Ensure everyone agree with other's design, idea
- Bug free interaction with all pages
- Smooth navigation between pages and views

### Notes
- Time to develop!!
