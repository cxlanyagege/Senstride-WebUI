### Sprint Details
- **Sprint Number:** 3
- **Start Date:** 2025-05-03
- **End Date:** 2025-05-30
- **Duration:** 45 minutes
- **Agile Framework:** Scrum

### Attendees
- **Development Team:** He Shen, Zhiman Zhang, Zeyu Wang, Zixing Guo, Xin Shen
- **Scrum Master:** Xin Shen
- **Product Owner:** Xin Shen
- **Stakeholders:** Product management team, Development team

### Sprint Goal
- Finalise development, implement all neccessary functionalities.

### Completed Work
| ID   | User Story                                         | Priority | Assignee | Status |
| ---- | -------------------------------------------------- | -------- | -------- | ------ |
| US26 | Post register questionnaire                        | High     | Xin      | Done   |
| US15 | Users statistics summary                           | High     | Zhiman   | Done   |
| US16 | Individual user statistics                         | High     | Zeyu     | Done   |
| US17 | Filtering users                                    | High     | Zeyu     | Done   |
| US21 | View geographical map showing critical events      | Medium   | Xin      | Done   |
| US4  | View multi-patient dashboard with fall risk levels | High     | He       | Done   |
| US5  | View short video clips of critical gait events     | High     | He       | Done   |
| US6  | Add and Review Clinician Notes                     | Medium   | Zixing   | Done   |
| US7 | Write clinical report | Medium | Zeyu | Done |
| US18 | Write admin report | High| Zeyu | Done |

### Incomplete Work

- na

### Demonstration
- **What was demonstrated:** 
  - Revised UI design
  - Revised version of sign up with Google authentication and regular form version.
  - Additional features on the patient dashboard
  - Admin/clinician view of dashboard with list of patients, report writing, note taking and map view.
- **Demo Format:** Zoom meeting live demo with clients

### Sprint Metrics & Insights
- **Velocity:** 30 story points delivered
- **Burndown Chart Analysis:** As the team has familiarised with front-end development using Vue, we are able to significantly accelerate in the development and deliver more user stories than the previous sprint. As the issue with authentication was solved, the team didn't encounter and significant blocker in this sprint.

- **Quality Metrics:** 
  - **Test coverage:** 
    - Code review performed using Github Copilot (see Sprint 3 code review section for more detail)
    - Estimated 90–95% of key user flows manually verified.

### Stakeholder Feedback
- Overall, the team did an excellent job in realising clients' ideation to reality, and thus, for majority of the features we delivered, there wasn't much of an adjustment needed. However, due to the limited experience in this industry, in many occassions, the team fails to think from the perspective of our users, raising minor adjustments. For instance, in the sign up page, the team designed the form from a developer's view and included all data we believe are essential for the algorithm to run. However, it was pointed out that it will be better for the flow if we keep the sign up form simplified, and additional information used to calculate the stability score can be added later on, such as using the risk assessment form. 
- The clients also clarified the intended setting of our system. Initially, the team interpreted the website as a publicly available platform. However, through ongoing communication, we learned that it is designed to function as an internal system managed within each aged care facility. Under this model, sign-ups can be monitored by clinicians or administrators, reducing the need for strict authentication. Furthermore, considering that some users may not be familiar with technology—and may not have email accounts—we plan to allow sign-ups without requiring an email address. For these accounts, login credentials (account ID and password) can be managed by an admin or clinician.
- The clients suggested limiting the amount of information presented at once, particularly on the patient dashboard. In response, we redesigned the dashboard to initially display a summarized view of all visualizations, allowing users to expand each component as needed. This ensures that users can quickly access the most important information without feeling overwhelmed.
- Mentor suggested that we have made a good progress so far, and we should ensure this sprint finalises all development, as the next sprint shouldn't involve any coding.

### Marker Feedback
Based on the feedback received form Sprint 2, we have implemented the following improvements:
- Added demonstration videos to wiki instead of the document folder.
- Separated sprint ceremonies by sprints instead of by ceremony type.