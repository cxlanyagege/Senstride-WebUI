# Sprint 1 - Prototype Validation

[![Prototype Validation](https://img.youtube.com/vi/2Wfd31M4gBE/0.jpg)](https://www.youtube.com/watch?v=2Wfd31M4gBE)

## Notes

We received the following feedback from our mentor:

Patients:
- Be aware of the UI design:
  - Add log out portal

Clinician:
- Be aware of the UI design:
  - Add return to list button so that clinicians/admins can view multiple patients easily
  - Clinician should be able to privately take notes for their own reference, as well as sending notification to patients regarding their concerns, instead of the single note taking section we have now.

Summary:
The team need to pay more attention on designing users' interaction with the system to ensure the logic is consistent, controls are clear and understandable, and the overall experience of using the website is comfortable.
Action:
In the future, whenever a new page/ feature is developed, all members, including the developer have to test them thoroughly to ensure a high quality UI/UX. Afterwards, let clients or external users (e.g. fellow students) to confirm their experience before deployment.

# Sprint 2 - Demonstration Video

[![Demo](https://img.youtube.com/vi/ZS6rBNPr_10/0.jpg)](https://youtu.be/ZS6rBNPr_10)

## Note

In this sprint, we haven't deploy the actual website to expose it to external access. The reason is because our team is a front-end only team, and the back-end team (SE-BlueRing) haven't provided us a valid deployment method. The client doesn't expect full connection between the front-end and back-end, and thus, we will use a demonstration video for this delivery.

## Existing Features Adjusted
The previous sprint is the planning phase, and thus no actual feature of the website was developed. We received feedbacks on the wireframe, and have used these feedback in the development of the actual website.

## Additiona Features Developed
- Landing Page: the landing page acts as an entry point of the system, which it allows the Senstride team to hold housekeeping information (e.g. system update, company blogs etc.), as well as holding protals to sign up and log in to the dashboard.

- Sign up: the sign up progess consists of two parts: role selection and information entry. There are three types of user: user (patient), clinician and admin, who each have different authorities and access to different data, and thus we would like to differentiate accounts accordingly. Furthermore, each user require different information filled for the sign up. For example, for patients, not only they are requried to fill in necessary account details (i.e. email, password), we also want to collect some basic information such as date-of-birth, height, weight, which can be used in the calculation of stability score. For clinician and admin, we don't require personal information, but need them to proivde certificates proving their authority.

- Log in: once signed up, all users are able to log in to their dashboard using their email adress or a given accout number, and the corresponding email. We have also attached a forgot password page.

- Patient Dashboard: displays a summarised stability score and 4 visualised stability data under different settings: straight walking, uneven ground, wet environment and climbing up stairs.

- Profile: a profile page showing patients' personal detail we collected in the sign up process.


Since the front-end part haven't been connected to an actual database, all pages above are only for display and no actual function.

# Sprint 3 - Deployed Website + Demonstration Video


## Deployed Website
[![Landing Page](https://github.com/FEIT-COMP90082-2025-SM1/SE-RedBack/blob/main/docs/img/Screenshot%202025-05-28%20201928.png)](https://cxlanyagege.github.io/)

Link: https://cxlanyagege.github.io/

## Demonstration video

[![Demo](https://img.youtube.com/vi/LWcxt1cz0zM/0.jpg)](https://youtu.be/LWcxt1cz0zM)

## Note

## Adjustments on existing features according to clients' feedback
- Landing page: as requested by Justin, we added Senstride's logo to banners, and changed the main colour tone to blue.
- Sign up: given the setting which users will be creating their account with a clinician or an admin, it's acceptable to create account without proper authentication through email. Therefore, for users who don't have email account, we allow them to sign up using a unique user name and a password.
- Patient's stability graphs: Tommy pointed out that the original design of the patient dashboard is too overwhelming with excessive information displayed all at once, which we modified to a more summarised view, and the detail page only shows up as a pop up window when the user clicks on the graph.
- Patient profile: simplified details recorded in the profile page since the sign up form has been changed. This page also supports changing information (e.g. changing date of birth)


## Additiona Features Developed
### Sign up
- Pre screen form: 5 questions shown to new coming patients. This allows us to calculate a stability score and display it on the dashboard before having actual data.

### Patient dashabord
- List of incident media: list of most recent critical events (near miss/miss) with its corresponding video and image.
- Incident over time: total number of critical events, classified by environment
- Zoomed in patient stability graphs: click on the stability graph to show a zoomed in version. The graph shows data with a longer time period and explanation of the metrics, and some recommendation according to the current stability score.
- Incident list: list of all incidents recorded for one patient.

### Admin/Clinican dashboard
- List of patients: a list of all patients under the admin/clinician's supervision. The list shows a summary of patients' current condition of: name, age, risk level, last incident detected, stability score, and portal to view the patient's dashboard or add note.
- List of report: a list of reports written by the clinician to their patients. We also support downloading report to a PDF version.
- Map: map of the age care facility with circles indicating indicents occured at different location (red = miss, orange = near miss). Hovering on the circle shows name of the patient and time of the incident. Clicking on the circle shows a more detailed information with an image or a video of that incident.

The responsive front-end is deployed using Github.io, so it's still not connected with a database. All data demonstrated now are hard-coded as small JSON files stored in the source code folder. Since our client haven't provide us with actual data, we had to come up with our own demo data while ensuring the realism.

# Sprint 4 - Final Release

## Demonstration Video
[![Demo](https://img.youtube.com/vi/bgIT1NWHCbk/0.jpg)](https://youtu.be/bgIT1NWHCbk)

## Deployed Website
[![Landing Page](https://github.com/FEIT-COMP90082-2025-SM1/SE-RedBack/blob/main/docs/img/Screenshot%202025-05-28%20201928.png)](https://cxlanyagege.github.io/)

Link: https://cxlanyagege.github.io/

Using the above URL, our client can view, test and demonstrate our production without any pre-requisit, credential nor set-up. The above link contains all webpages developed for this project with completed and error-free functionalities which were thoroughly tested by members and ready to be showcased.

## Note

Using the URL provided above, our client can view, test, and demonstrate our production without any prerequisites, credentials, or setup. The link contains all web pages developed for this project, with complete and error-free functionalities that have been thoroughly tested by team members and are ready to be showcased.

---

## Project Completion Status

As requested during the first client feedback meeting (see **Meeting #2** in the industry meeting notes), we have successfully delivered the most essential user stories:

- **US1: Login** – A portal that allows users with a valid account to log in to their dashboard.
- **US2: Sign Up** – A portal that enables new users to create an account with the appropriate authentication, distinguished by user type (i.e., Patient, Clinician, and Admin). Sign-up via Google account is supported, with a default form available for those without a Google account.
- **US4: Clinician’s Multi-Patient Dashboard** – Clinicians can view a list of patients under their supervision. Each row includes a button that redirects to the corresponding patient dashboard.
- **US5, US11, US12: View Summary of Critical Events** – These stories collectively enable Admins, Clinicians, and Patients to view a list of critical events detected by the device. Each event includes the occurrence date, event type (near miss/miss), and accompanying media (video clip or image).
- **US8: Patient Dashboard** – A data dashboard presenting graphical summaries of a patient’s stability performance, including an overall summary, a list of critical events, and stability scores across different environments over time.
- **US10: Patient Overall Stability Score** – An integer score representing the patient’s current stability, displayed prominently on their dashboard.
- **US15 & US16: Admin’s Multi-Patient Dashboard** – Functionally identical to the clinician's dashboard, with role-specific authentication.
- **US18: Report Writing** – Clinicians and Admins can write reports to document key observations for each patient.
- **US21: Geographical Visualization of Events** – An interactive map showing the locations where events occurred, accessible to Clinicians and Admins.

Throughout sprints, the teams understanding on the project setting developed, and thus, the organisation of user stories changed. Initially, only admin users are allowed to view the facility map (US21), and thus our initial plan was to have separate dashboard views for admins and clinicians. However, the access to map was later opened to clinican users, and thus we combined their dashboard to having the same front-end layout, but different data transmitted from the backend according to the user's credential.

In addition, we delivered the following **additional features**:

- **US3: Landing Page** – The first page users see upon visiting Senstride’s website, featuring company information and links to sign up or log in. This offers a more welcoming experience.
- **US26: Pre-screen Assessment** – A five-question assessment for first-time patients, providing a baseline evaluation of their stability before data collection begins.
- **US17: Patient Filtering** – Admins and Clinicians can filter the list of patients using customizable criteria.
- **US6 & US7 & US23: Note taking for both and report Writing for clinicians** – Clinicians can write both formal reports and informal notes for individual patients, similar to Admin capabilities.
