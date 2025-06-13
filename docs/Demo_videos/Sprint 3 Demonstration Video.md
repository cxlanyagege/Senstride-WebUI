Link: https://cxlanyagege.github.io/

Demonstration video: https://youtu.be/LWcxt1cz0zM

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