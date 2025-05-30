# Deployed Responsive Frontend

[![Landing Page](https://github.com/FEIT-COMP90082-2025-SM1/SE-RedBack/blob/main/docs/img/Screenshot%202025-05-28%20201928.png)](https://cxlanyagege.github.io/)

Link: https://cxlanyagege.github.io/

## Note

## Adjustments on existing features
- Landing page: added Senstride's logo to banners, changed main colour tone to blue, change the placeholder video to a more relevant video for realism.
- Sign up: added Google authentication for sign up using Google account. Simplified the sign up form as requested by the client.
- Patient's stability graphs: changed UI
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

