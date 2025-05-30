# User Story Overview

Link to Figma wireframe/prototype design: https://www.figma.com/design/OrFvOpNcSMckIaZnTwFS27/Senstride?node-id=0-1&t=dvv3uLerYYquEjxk-1

| ID   | As a...         | I want to...                                                   | So that...                                                    | Priority | Estimation | Justification for Estimation                                     | Status | Acceptance Criteria                                                                                                                                                          | Dependencies |
|------|------------------|----------------------------------------------------------------|----------------------------------------------------------------|----------|------------|------------------------------------------------------------------|--------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------|
| US1 | User | Login securely | I can access my data dashboard | High | 2 | Standard login flow with 2FA; not complex but essential | Completed | - Login with email/account number<br>- Secure authentication (2FA)<br>- Login failures logged<br>- Redirect to user dashboard | None |
| US2 | New user | Sign up and be assigned with the correct authority | Create a suitable account | High | 4 | Multi-role form with validation and verification increases complexity | Completed | - Dynamic form based on user type<br>- Field validation and verification<br>- Confirmation email and tutorial<br>- Redirect to dashboard | None |
| US3 | New audience | View a homepage of Senstride | Gain knowledge on the service and product | Low | 1 | Static informative page with minimal logic |Completed | - Informational landing page<br>- Login/Sign-up visible in header | None |
| US4 | Clinician | View summary of all patients | Identify high risk patients | Medium | 3 | Involves dashboard layout and filter logic | Draft | - Patient cards with scores and events<br>- Risk level and filters<br>- Dashboard overview | US1 |
| US5 | Clinician | View recorded video | Assess critical events | Medium | 2 | Requires secure video integration and playback | Draft | - View 10s clips per event<br>- View Clip button<br>- Secure timestamped storage<br>- Tied to US4 | US4 |
| US6 | Clinician | Add notes in patients' record | Document clinical records | Low | 2 | Text input + history display, low complexity | Draft | - Notes section per patient<br>- Reverse chronological list<br>- Notification to patient<br>- Tied to US4 | US4 |
| US7 | Clinician | Generate summary report | Have better analysis and discussion with patients | Low | 4 | PDF generation and formatting adds overhead | Draft | - Export includes stability summary<br>- Event logs and notes<br>- PDF format<br>- Tied to US4 and US6 | US4, US6 |
| US8 | Fall-risk user | View charts of gait stability in different environments | Find recommendations to reduce my risk | High | 7 | Complex visualization and interactivity across data types | Completed | - 4 environment-specific charts<br>- Risk colors and data points<br>- Filter by date<br>- Tooltips and descriptions | US1 |
| US9 | Fall-risk user | Receive monthly email summaries | Have a regular record of progress | Low | 4 | Backend scheduled emails with formatting logic | Draft | - Automated email monthly<br>- Includes score and events summary<br>- Link to full dashboard | US10, US11 |
| US10 | Fall-risk user | See overall mobility risk score | Understand fall risk level | High | 2 | Score calc + visual presentation, relatively simple | Completed | - Display risk score with colors<br>- Filters by date<br>- Tied to US8 | US8 |
| US11 | Fall-risk user | View detailed information about my falls and near-misses | Identify situations and environments where I'm most vulnerable | High | 4 | Requires filtering and long-term incident storage | Completed | - Categorized incidents with date/time/location<br>- Filter by type/date<br>- Stored for 5 years | US1 |
| US12 | Fall-risk user | View images and video recordings of my incidents | Visually understand what happened during these events | Medium | 2 | Video playback integration; tied to incident data | Draft | - RGB + foot video playback<br>- 10s per event<br>- Videos expire in 30 days | US11 |
| US13 | Fall-risk user | Export my mobility data | Share information with my healthcare providers or family members | Low | 3 | PDF generation and export formatting | Draft | - Export as PDF with score, summary, charts<br>- One-click download | US10, US11 |
| US14 | User | Chat to my clinicians | Get more suggestions or advice on my fallings | Medium | 5 | Real-time chat system with notifications and attachments | Draft | - Real-time chat UI with message history<br>- Attachments support<br>- Notification integration | US1 |
| US15 | Admin | View a summary of users fall statistics | Identify current fall risks at a glance | High | 4 | Dashboard with aggregate statistics | Draft | - Summary view with totals and averages<br>- Drill-down on specific metrics | US1 |
| US16 | Admin | View detailed statistics for individual users | Understand the current situations of this user and take necessary actions | High | 2 | User profile-level statistics display | Draft | - Detailed view by time range<br>- View fall history and trend charts | US15 |
| US17 | Admin User | Filter users by fall frequency or risk level | Focus on users who need immediate attention | High | 2 | List filtering and reset logic | Draft | - Filters by frequency and risk<br>- Multi-filter support and reset | US15 |
| US18 | Admin | Draft a report for a specific user | Print off the report and discuss how to mitigate fall risk | High | 3 | Custom input and export functionality | Draft | - Write, save, and print report<br>- Confirmation messages on actions | US16 |
| US19 | Admin | See an AI-generated short report about a user | Save time drafting and focus on key issues | Medium | 7 | AI integration and dynamic summary logic | Draft | - Generate summary using AI model<br>- Confirm or discard generated output | US16 |
| US20 | Admin | Email the report to a user | Save time when multiple users have issues | Medium | 2 | Email backend integration with validation | Draft | - Email generated report<br>- Handle send errors gracefully | US18 |
| US21 | Admin User | View a map of the city with high risk areas labelled | Locate those areas and contact with third parties to improve infrastructure | Medium | 6 | Map integration with filtering and color-coded risk overlay | Draft | - Map view with colored high-risk areas<br>- Interactive map with zoom and region filter | US15 |
| US22 | Admin | View a list of users when clicking on a particular risky area | See who is involved and contact them to avoid future falls | High | 5 | Map-to-list integration with contact/note features | Draft | - Click on area shows user list<br>- Sort by falls/stumbles<br>- Contact and note options | US21 |
| US23 | Admin | Leave a note for a user regarding risky behavior | Document and communicate safety feedback | Medium | 3 | Text notes system with basic UI and notification | Draft | - Add note on user<br>- Save and notify user<br>- View notes history | US22 |
| US24 | Admin | View area risk history over time | Understand patterns and support strategic decisions | Medium | 4 | Historical heatmap and time-based filtering | Draft | - Risk heatmap over time<br>- Time range filters<br>- Toggle between weeks/months | US21 |
| US25 | Admin | Export full facility summary report | Share findings with management and partners | Medium | 3 | Generate PDF summary report of all users/areas | Draft | - PDF export with stats, user summaries, risk zones<br>- Include date range and charts | US15, US16 |
| US26 | User | Pre-screen assessment | Perform pre-screen assessment before successful sign up | High | 2 | 1 sp for gathering question, 1 sp for creating the page | Draft | Ensure we've sourced 5 reliable and useful questions, and the page is displayed clearly with correct routing | US2 |

# Detailed User Stories
## Epic: Main Page
### User Story ID: US1
- **Title:** Secured Login
- **As a** user, **I want to** login securely, **so that** I can access my data dashboard.
- **Priority:** High
- **Status:** Completed
- **Estimation:** 2 story points
- **Acceptance Criteria:**
  - User can Login with email address/account number.
  - User can Login using secure authentication.
  - Two-factor authentication (2FA) is implemented.
  - Login failures are logged for security monitoring.
  - Logged in users should be directed to the correct dashboard.

### User Story ID: US2
- **Title:** Multitype user sign up
- **As a** new user, **I want to** select my user type and sign in with corresponding information, **so that** create a new account with correct authority.
- **Priority:** High
- **Status:** Completed
- **Estimation:** 4 story points
- **Acceptance Criteria:**
  - Once clicked on "sign-up" in the homepage, users should be directed to a user type selection page
  - Selecting a user type updates the form fields dynamically.
    - If the user selects "patient", the form should include: Name, age, email, mobile, password, heigth, weight, referred by
    - If the user selects "clinician", the form should include: name of the clinic, some special certificate verifying the clinic, name, email, mobile, password
    - If the user selects "age care facility", the form should include: name of the facility, name of the account manager, contact, email, password, address, some special certificate verifying the facility.
  - Required sections must be filled and validated before proceeding the signup.
  - Mobile or email should be verified with code
  - Once successfully logged in, user should receive a confirmation email with a welcome message and their basic detail: name, contact etc.
  - After sign up, user should be directed to their dashboard and optionally with a tutorial.

Update (29/4):
  - Role selection remains, but sign up form is simplified to containing only email and password.
  - A screening assessment form will be shown afterwards (see US 26)
  - Log in should be shown after the assessment page.

### User Story ID: US3
- **Title:** Landing Page
- **As a** new audience, **I want to** see a homepage displaying main service and product provided by Senstride, **so that** gain a better knowledge before joining Senstride.
- **Priority:** High
- **Status:** Completed
- **Estimation:** 1 story point
- **Acceptance Criteria:**
  - A template of landing page with no real data (as not given by clients)
  - Has a header holding the login and sign up portal

### Product Backlog Considerations
- **Epic:** Main page
- **Sprint Placement:** Sprint 2
- **Business Value:** These parts act as the starting pages of our website

## Epic: Clinician
### User Story ID: US4
- **Title:** View multi-patient dashboard with fall risk levels
- **As a** clinician, **I want to** view a dashboard summarizing multiple patients’s gait stability and fall risk, **so that** I can quickly identify patients who need attention.
- **Priority:** Medium
- **Status:** Draft
- **Estimation:** 3 story points
- **Acceptance Criteria:**
  - The dashboard lists all assigned patients.
  - Each patient card shows stability score, recent events, and risk level, etc.
  - Patients can be filtered by name, stability score etc.

### User Story ID: US5
- **Title:** View short video clips of critical gait events
- **As a** clinician, **I want to** view short video clips of fall-related events, **so that** I can assess the context and validate the algorithm’s output.
- **Priority:** High
- **Status:** Draft
- **Estimation:** 2 story points
- **Acceptance Criteria:**
  - A “view clip” button is shown next to each critical event.
  - Clips are approximately 10 seconds long.
  - Clips are tied to specific timestamps and stored securely.
- **Dependencies**：
  - Embedded within clinician's view of patients' personal dashboard.

### User Story ID: US6
- **Title:** Add and Review Clinician Notes
- **As a** clinician, **I want to** add notes to a patient’s profile and review past entries, **so that** I can track clinical observations and provide continuity of care.
- **Priority:** Medium
- **Status:** Draft
- **Estimation:** 2 story points
- **Acceptance Criteria:**
  - A notes section is present in each patient profile.
  - Notes are stored with the clinician's name and timestamp.
  - All previous notes are listed in reverse chronological order.
  - A notification will be sent to the patient
- **Dependencies**:
  - Embedded within clinician's view of patients' personal dashboard.

### User Story ID: US7
- **Title:** Generate and download a clinical summary report
- **As a** clinician, **I want to** download a report of a patient’s mobility data and notes, **so that** I can share it with other care providers or discuss it during appointments.
- **Priority:** Low
- **Status:** Draft
- **Estimation:** 4 story points
- **Acceptance Criteria:**
  - Report includes stability summary, critical event log, and clinician notes.
  - PDF or print-ready format
  - Report generation available per patient
- **Dependencies**:
  - Clinician dashboard

### Product Backlog Considerations
- **Epic:** Clinician
- **Sprint Placement:** Sprint 2
- **Business Value:** These stories contribute to the pages viewed by clinicians who want to see the result of their patients for better analysis on their health.

## Epic: User
### User Story ID: US8
- **Title:** Access gait stability charts
- **As a** fall-risk user, **I want to** view charts of my gait stability in different environments, **so that** I can find recommendations on how to reduce my risk.
- **Priority:** High
- **Status:** Completed
- **Estimation:** 7 Story Points
- **Acceptance Criteria:**
  - display 4 plots for different environment types
  - each chart shows gait stability trends overtime with clear data points
  - charts highlight periods of decreased stability using different colours (red for high risk, yellow for medium risk, green for stable)
  - user allows to click a data point to get more detailed information including specific stability metrics, time, and location
  - option to filter data across different time periods.
  - brief explanations of what the stability measurements mean
  - data points are clear and readable

Update (29/4)
- Each graph should have a detail page, which users can click on the graph or sidebar to navigate to that page, where clinician and admin can add notes to it, and the note will be shown to the users.


### User Story ID: US9
- **Title:** Receive and view monthly email summaries
- **As a** fall-risk user, **I want to** receive monthly monthly email summaries, **so that** I can have a regular record of my progress in my email archive.
- **Priority:** Low
- **Status:** Draft
- **Estimation:** 4 Story Points
- **Acceptance Criteria:**
  - email is automatically sent on the first day of each month
  - summary includes current mobility risk score
  - summary includes the number of falls and near-misses in 4 different environments during the month.
  - contains link to access full dashboard for more details
  - email format is clear and readable for elderly user

### User Story ID: US10
- **Title:** view overall mobility risk score
- **As a** fall-risk user, **I want to** see my overall mobility risk score on the dashboard, **so that** I can understand my current fall risk level
- **Priority:** High
- **Status:** Completed
- **Estimation:** 2 story points
- **Acceptance Criteria:**
  - the score is categorised as "Low", "Medium" and "High"
  - the score is displayed with different colours (green for low, yellow for medium, red for high)
  - ability to select different date ranges to view how risk score changes overtime
- **Dependencies**:
  - Need to have a data visualisation page

Update (29/4):
 - Score shown as integer, the higher the value the better their stability.

### User Story ID: US11
- **Title:** view detailed about incident
- **As a** fall-risk user, **I want to** view detailed information about my falls and near misses, **so that** I can identify situations and environments where I'm most vulnerable
- **Priority:** High
- **Status:** Completed
- **Estimation:** 4 Story Points
- **Acceptance Criteria:**
  - incidents are categorised as "Fall" and "Near miss"
  - incident list shows date, time, and location of each incident
  - display list of incidents that can be filtered by date range and type (fall or near miss)
  - incidents remain accessible for review for 5 years
- **Dependencies**:
  - Patients' personal dashboard

### User Story ID: US12
- **Title:** Access image and video playback
- **As a** fall-risk user, **I want to** view images and video recordings of my incidents, **so that** I can visually understand what happened during these events
- **Priority:** Medium
- **Status:** Draft
- **Estimation:** 2 Story points
- **Acceptance Criteria:**
  - video player supports RGB video (640×480)
  - each video shows 10 seconds per critical event
  - system displays both environmental video and foot video for each incident
  - videos are accessible for 30 days
- **Dependencies**:
  - Patients' personal dashboard

### User Story ID: US13
- **Title:** Export mobility data report
- **As a** fall-risk user, **I want to** export my mobility data in a printable format, **so that** I can share this information with my healthcare providers or family members
- **Priority:** Low
- **Status:** Draft
- **Estimation:** 3 Story points
- **Acceptance Criteria:**
  - export data as PDF document
  - export includes overall risk score, summary statistics, and key charts
  - export includes the date range of the data
  - simple, one-click export process that is easy for elderly users

### User Story ID: US14
- **Title:** Basic chat function
- **As a** user, **I want to** chat to my clinicians, **so that** I can get more suggestions or advice on my fallings.
- **Priority:** Low
- **Status:** Draft
- **Estimation:** 5 
- **Acceptance Criteria:**
  - Given the user is logged into the platform,  
    When the user clicks on the "chat" icon on dashboard,  
    Then the chatbox should pop up and allow user to send messages.
  - Given the user is opened the chatbox,  
    When the user types a message and send it out,  
    Then the message should be sent to the clinician and appear in the chat area.
  - Given the clinician sends a message back to the user,  
    When the message is received by the user's terminal,  
    Then it should appear in the chatbox in real-time.
  - Allows user to add attachment (e.g. files, images)
  - Documents chat history

### Product Backlog Considerations
- **Epic:** User (patients)
- **Sprint Placement:** Sprint 2
- **Business Value:** These stories contribute to the pages viewed by general patients wearing Senstride's devices to track their gait and want to view the data using our website.

## Epic: Admin
### User Story ID: US15
- **Title:** Users statistics summary
- **As a** admin user, **I want to** view a summary of users fall statistics, **so that** I can identify current fall risks at a glance.
- **Priority:** High
- **Status:** Draft
- **Estimation:** 4
- **Acceptance Criteria:**
  - Given the admin user is logged into the platform,  
    When the admin navigates to the "Statistics Summary"/"Overview"/"Home" page,  
    Then a summary of all users' fall statistics should be displayed, including total falls, average risk level, and high-risk users count.
  - Given the admin user is viewing the summary,  
    When the admin clicks on a specific statistic (e.g., high-risk users),  
    Then the system should display a detailed breakdown on the selected category.

### User Story ID: US16
- **Title:** Individual user statistics
- **As a** admin user, **I want to** view detailed statistics for individual users, **so that** I can understand current situations of this user and take necessary actions.
- **Priority:** High
- **Status:** Draft
- **Estimation:** 2
- **Acceptance Criteria:**
  - Given the admin user is on the "Users" page,  
    When the admin clicks on a specific user,  
    Then the system should display detailed statistics for that user, including fall history, risk level trends, and incident locations.
  - Given the admin user is viewing a user's detailed statistics,  
    When the admin selects a specific time range,  
    Then the statistics should update to reflect data from the selected period.
- **Dependencies**:
  - Admin dashboard

### User Story ID: US17
- **Title:** Filtering users
- **As a** admin user, **I want to** filter users by fall frequency or risk level, **so that** I can focus on users who need immediate attention.
- **Priority:** High
- **Status:** Draft
- **Estimation:** 2
- **Acceptance Criteria:**
  - Given the admin user is on the "Users" page,  
    When the admin applies filter(s) for fall frequency or risk levels,  
    Then the system should display only users matching this filter criteria.
  - Given the admin user has applied multiple filters,  
    When the admin clears all filters,  
    Then the system should display the full list of users again.

### User Story ID: US18
- **Title:** Writing Report
- **As a** admin user, **I want to** draft a report for a specific user about their falling / risky activities, **so that** I can print off the report and discuss with them on how to mitigate the risk of falling.
- **Priority:** High
- **Status:** Draft
- **Estimation:** 3 Story points
- **Acceptance Criteria:**
  - Given the admin user notes a user with high frequency or signs on risky events, when the user clicks on "Add notes" or "Add report", then a text box should appear on the side of the web.
  - Given the admin user finishes writing a report of the current user, when admin user clicks on "Save", then a confirmation message should pop up and the text box is gone, with the message or notes saved explicitly for this user in the database.
  - Given the admin user just saved the report, when the admin user clicks on "Print" floating box on one side of the report, then the report should be printed out

### User Story ID: US19
- **Title:** Report Extracting and Generation
- **As a** admin user, **I want to** see an AI-generated short list-like report about a specific user, **so that** I can save time on drafting the report myself and focus on key issues from all the statistics shown on dashboard.
- **Priority:** Medium
- **Status:** Draft
- **Estimation:** 7 Story points
- **Acceptance Criteria:**
  - Given the admin user views the list of users and click on a specific user to see the profile, info etc, when the user clicks on "Generate with AI", then a floating dialogue should pop up and starts generating quick, short, list-like summary of this user.
  - Given the report just finished generation, another question should pop up at the bottom of the generated summary asking if the user wants to apply to the report/note, when user choose the option, the dialogue should disappear and the summary should appear in the summary section.
  - Given the user wants to use different AI model to generate summary, when the user chooses from a list of model options and click on one of them, that model should be chosen to generate the summary.

### User Story ID: US20
- **Title:** Email Reports
- **As a** admin user, **I want to** email the report to corresponding user directly other than printing off the report, **so that** I can save time discussing with each user when more users have issues.
- **Priority:** Medium
- **Status:** Draft
- **Estimation:** 2 Story points
- **Acceptance Criteria:**
  - Given the admin user finishes writing the report for a specific user, when the user clicks on "Send over", then the report should be sent to the email address recorded in the user profile section.
  - Given the admin user just sent the email, when something wrong occurs and the email can not be sent, then a short message should pop up saying "Unable to send the email", with a possible issue stated as well.

### User Story ID: US24
- **Title:** Risky area displayed
- **As a** admin user, **I want to** View a map of the city with high risk areas labelled, **so that** I can locate those areas and contact with third parties to improve the infrastructures.
- **Priority:** Medium
- **Status:** Draft
- **Estimation:** 6 Story points
- **Acceptance Criteria:**
  - Given the admin user logs into the system and see the dashboard, when they switch to the "Map" tab locate on the left panel of the screen, then a minimised map is displayed right on the centre of the screen.
  - Given the admin user sees the map, when they maximise the map, and apply filters, then the map should focus on a certain region with high risk areas blurred with colour and labelled with maybe the area type (park, street etc).

Update (29/4):
- Clinicians can now view the map as well.

### User Story ID: US25
- **Title:** User Summary
- **As a** admin user, **I want to** View a list of users when clicking on a particular risky area, **so that** I can see who are involved and contact with them to avoid future falling occurs.
- **Priority:** High
- **Status:** Draft
- **Estimation:** 5 Story points
- **Acceptance Criteria:**
  - Given that the admin user wants to see users who are "involved" in a certain risky area, when the admin user clicks on the area, then a list of users should appear as a side window box and user can sort the list by number of times falling, number of times stumbled etc.
  - Given that the admin user sees a particular user and want to contact with them, when the admin user clicks on "Contact" button alongside that user, then the user is brought to the email window so they can be notified first or arranged a meetup with the admin.
  - Given that the admin user sees a particular user and want to contact with them, when the admin user clicks on "Notes" button alongside that user, then the admin is able to leave a note and the user side will be notified on this note.

### Product Backlog Considerations
- **Epic:** Admin
- **Sprint Placement:** Sprint 3
- **Business Value:** These stories contribute to pages viewed by admin users (managers from age care facilities) who want to track and manage their residents' health condition and ensure safety inside their facility.

Newly added:

### User Story ID: US 26
- **Title:** Pre-screen assessment
- **As a** user, **I want to** go through a pre-screen assessment when signing up before proceeding to the dashboard, **so that** I can have an initial assessment before using the wearable devices and having actual gait data.
- **Priority:** High
- **Status:** Draft
- **Estimation:** 2 Story Points
- **Acceptance Criteria:**
  - After entering email and password for Sign up, users should be directed to the form
  - The form should contain 5 questions that the team gathered and selected from reliable sources
  - The data can be transferred to the backend and calculate a screening score.
- **Dependency:**
  - US2: We need to have a sign up page so that the assessment page can be shown afterwards
- **Note:**
  - 1 story point (half day) for researching and finding 5 questions, 1 story point for coding the page and append with the correct routing.