# Product Demonstration Video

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
