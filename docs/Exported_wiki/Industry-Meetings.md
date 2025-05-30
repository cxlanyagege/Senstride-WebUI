# Meeting Notes

## Preparation

For datailed information, please refer to [Industry Meeting Preparation](Industry-Meeting-Preparation)

## [Introduction Meeting #1]

- **Date:** 2025-03-20
- **Time:** 16:00-17:20
- **Location/Platform:** Zoom
- **Attendees:**
  - Senstride: Tommy Peng， Mingrui Sun，Manjun
  - Mentor: Jim Hiso
  - RedBack: Zixing Guo, Zhiman Zhang, He Shen, Zeyu Wang, Xin Shen
  - BlueRing: Zhizheng Wu, Yuze Du, Zexuan Zhu, Jiaqi He 
- **Agenda:**
  - Introduce attendees
  - Clarifiy project scope
  - Project timeline overview
  - Project outcome expectation
  - Communication method and frequency
- **Discussion Points & Notes:**
  - Project detail clearly explained and all members understand what product will be developed in future sprints
  - Meet clients via Zoom fortnightly, occasionally in person
- **Action Items:**
  - Negotiate with the other team to decide team's responsbility (front end/backend) - Assigned to: All members - Due by: 21/03/25
  - Follow up email - Assigned to: Xin Shen - Due by: 24/03/25
- **Next Meeting:** TBA

---

## [Features Design and Planning Meeting #2]

- **Date:** [2025-04-08]
- **Time:** [03:00 PM]
- **Location/Platform:** [Zoom](https://unimelb.zoom.us/j/88528576571?pwd=KMIIL0EfXztC7yc7rOaplBo91PhVow.1)
- **Attendees:**
  - Senstride: Tommy Peng，Mingrui Sun，Justin Fong
  - RedBack: Zixing Guo, Zhiman Zhang, He Shen, Zeyu Wang, Xin Shen
- **Agenda:**
  - Dicuss the user stories
  - Demonstrate the figma prototype
  - Align with the features implementation's priority
- **Discussion Points & Notes:**
  - Clinician sign-up requires admin approval, with basic initial info; will allow modification later.
  - Chart displays should focus on clarity for elderly users—simple, readable info with large fonts and intuitive plots.
  - Data visualizations can be similar from Garmin (e.g., walking speed, risk levels) should be accessible by day/week/month.
  - Risk scores should be categorized by time and environment, and represented on a 0–100 scale (low/medium/high).
  - Emphasize simple sidebar with relevant chart types; keep complex details hidden.
  - Three key graphs and a near-miss incident section are core components of the dashboard.
  - Low priority for printable PDF reports and report generation.
  - Clinician dashboard should include:
	* Patient list with key info (age, name, score, fall count).
	* Shared notes to patients (low priority).
	* Private notes for clinicians to document and refer to later.
  - Chatboard feature is not required at this stage.
  - Priority feature view: focus on items 1, 2, 4, 5, 8, 10, 11, 12, 15, 16, 18, 21.

- **Action Items:**
  - Implement clinician sign-up workflow with admin approval
  - Design data charting interface with accessible UI for elderly user
  - Develop visual risk scoring system (0–100 scale with categories)
  - Integrate video/image attachment functionality for incidents
  - Set up clinician dashboard with patient list and detailed views
  - Sketch data/variable structure and send to Justin and Tommy
- **Next Meeting:** TBC

---

## [Sprint 2 Deployment Report Meeting #3]

- **Date:** [2025-04-29]
- **Time:** [03:00 PM]
- **Location/Platform:** [Zoom](https://unimelb.zoom.us/j/86549044450?pwd=foXLMoFbPtLUnObhKXxWUQbyiBOD2v.1)
- **Attendees:**
  - Senstride: Tommy Peng，Mingrui Sun，Justin Fong
  - RedBack: Zixing Guo, Zhiman Zhang, He Shen, Zeyu Wang, Xin Shen
- **Agenda:**
  - Dicuss the UI design
  - Demonstrate the current webpage
  - Align with the features design (authentication/landing page/patient's dashboard)
- **Discussion Points & Notes:**
  - Sign up first, then complete user profile (clinician-assisted).
  - Skip facility verification and admin address fields (assume preauthorisation).
  - Data visualizations: Add secondary graph view (like iPhone Health app).
  - Too much info shown — improve clarity and contrast (important = bigger).
  - Patient's profile should include fall risk factors: past falls, medication, health conditions.
  - Patient's dashboard should include:
	* Display: stability level, number of videos/images.
	* Near miss/falls: View by day/month, and visualize trends if they are increasing.
  - Admin dashboard: summarise falls, near misses, and overall health data.
  - The map feature should be visible on both the admin and clinician dashboards

- **Action Items:**
  - Update Product Backlog according to the feedback - Assigned to: Xin - Due by: 01/05/2025
  - Plan for Sprint 3, incorporating tasks of making adjustments on existing products according to the feedback, and updated user story - Assigned to: Xin - Due by: 01/05/2025
  - Simplify signup form fields and add another page for profile completion questions after signup - Assigned to: Xin Shen - Due by: 05/05/2025
  - Develop secondary graph view for viewing walking data details. - Assigned to: He - Due by: 07/05/2025
  - Improve contrast in visuals — emphasise key data and make UI consistent - Assigned to: Everyone - Due by: 11/05/2025 
  - Add clickable list for videos/images on patient dashboard. - Assigned to: Zixing Guo - Due by: 11/05/2025
  - Design Clincian dashboard with clickable list of patients'info - Assigned to: Zhiman Zhang - Due by: 13/05/2025
  - Design Admin dashboard with clickable list of all patiens'info and the label the near miss/fall location on map - Assigned to: Zeyu - Due by: 13/05/2025
- **Next Meeting:** TBC

## [Regular Meeting #4]

- **Date:** [2025-05-13]
- **Time:** [03:00 PM]
- **Location/Platform:** [Zoom](https://unimelb.zoom.us/j/86549044450?pwd=foXLMoFbPtLUnObhKXxWUQbyiBOD2v.1)
- **Attendees:**
  - Senstride: Tommy Peng，Mingrui Sun，Justin Fong
  - RedBack: Zixing Guo, Zhiman Zhang, He Shen, Zeyu Wang, Xin Shen
- **Agenda:**
  - Discuss layout and UI responsiveness
  - Demo and walkthrough of current webpage
  - Review dashboard functionality and data visualization formats
  - Confirm map feature behaviors
  - Finalize demo preparation plans
- **Discussion Points & Notes:**
  - **Layout & UI:**  
    - Ensure mobile responsiveness — layout must adapt properly to smaller screens.  
  - **Data Integration & Backend:**  
    - Try using real data for testing/demo.  
    - Clarify backend integration status and feasibility for the demo.  
    - Focus on demonstrating core functionality effectively.  
  - **Authentication:**  
    - Not all elderly users have Google accounts — explore alternative sign-up methods.  
  - **Dashboards:**  
    - High priority: Complete all three dashboards (patient, clinician, admin).  
    - Align stability environment data visualisation format with straight walking format.  
    - Add a "Recommendation" section for high-risk patients (e.g., prompt to contact clinician).  
    - Handle stability graph scalability — ensure visuals remain clear when data is stable (low variance).  
  - **Map Features:**  
    - Placeholder images are acceptable for now.  
    - Incident dots should show a short description with timestamp and title on hover.  
    - Clicking incident on map should link to associated media (videos/images).  
    - Map feature restricted to clinician and admin views only.  
  - **Demo Preparation:**  
    - Host webpage on client’s laptop to allow hands-on testing.  
    - Send codebase to client by end of week so they can run it and demo to stakeholders.  
    - Tidy up all graphs to ensure UI alignment and presentation quality.  

- **Action Items:**
  - Ensure mobile layout adjustments are complete - Assigned to: He Shen - Due by: 27/05/2025  
  - Investigate and implement alternative sign-up options - Assigned to: Zixing Guo - Due by: 27/05/2025  
  - Finalize all three dashboards with aligned data visualisation and recommendation section - Assigned to: Zeyu Wang  - Due by: 29/05/2025  
  - Ensure stability graph remains clear in low-fluctuation cases - Assigned to: He - Due by: 29/05/2025  
  - Map: Add hover descriptions, timestamp, and title to incident dots - Assigned to: Zhiman Zhang - Due by: 27/05/2025  
  - Link map incidents with corresponding media (videos/images) - Assigned to: Xin Shen & Zixing Guo - Due by: 27/05/2025  
  - Restrict map access to admin and clinician dashboards - Assigned to: Xin Shen  - Due by: 25/05/2025  
  - Host working demo on client’s laptop - Assigned to: He Shen - Due by: 24/05/2025  
  - Send codebase to client for self-demo - Assigned to: Xin Shen - Due by: 24/05/2025  
  - Tidy and align graphs on the webpage UI - Assigned to: Everyone - Due by: 23/05/2025 
- **Next Meeting:** TBC


---
