# Senstride

A front-end project which visualizes and analyzes data for fall risk assessment. Designed to support clinicians and researchers in reducing falls among the elderly.

## Team: SE-Redback

The Redback team consists of the following members:

- [Zixing Guo (Christine)](https://github.com/Christine-zixingguo)
- [He Shen (Steven)](https://github.com/cxlanyagege)
- [Xin Shen](https://github.com/Xinsssss)
- [Zhiman Zhang (Rachael)](https://github.com/Raquuu)
- [Zeyu Wang (Dennis)](https://github.com/dennnnnnnnnis)

## Repository Structure

```plaintext
├── docs/                             # Documentations
|   ├── Demo_video                    # Link to video + note for prototype validation sessions
│   ├── Export_wiki/                  # Exported Wiki
│   ├── img/                          # Images
|   ├── workflow-guideline.md         # Workflow Guideline (Version Control Plan)
├── src/                              # Source code
├── CHANGELOG.md                      # Updates tracker
└── README.md
```

## Setup

1. [VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).
2. [Node.js](https://nodejs.org/en/download/) (LTS version recommended).

## Build & Run

To set up and run the project locally, follow these steps:

0. **Go to source directory**

   ```sh
   cd src/
   ```

1. **Install Dependencies**

   ```sh
   npm install
   ```

2. **Start the Development Server**

   ```sh
   npm run dev
   ```

3. **Build for Production**

   ```sh
   npm run build
   ```

4. **Preview the Production Build**

   ```sh
   npm run preview
   ```

For more details, refer to the [Vite Configuration Reference](https://vite.dev/config/).

## Development

### Setting Up the Mock Backend Service

To enable Google OAuth sign-in and other backend features, you need to set up the mock backend service:

1. **Navigate to the mockBackend directory**

   ```powershell
   cd src/src/mockBackend
   ```

2. **Install Backend Dependencies**

   ```powershell
   npm install
   ```

3. **Start the Backend Service**

   ```powershell
   npm start
   ```

The mock backend service will run on http://localhost:3000 and handle authentication requests, including Google OAuth. Keep this service running alongside your development server for full functionality.

## Documentation

- [**Changelog**](./CHANGELOG.md): View the project's update history.
- [**Workflow & Version Control**](./docs/workflow-guideline.md): Learn about the team's development workflow.
- [**GitHub Wiki**](https://github.com/FEIT-COMP90082-2025-SM1/SE-RedBack/wiki): Access detailed documentation and guides.
- [**GitHub Project**](https://github.com/orgs/FEIT-COMP90082-2025-SM1/projects/38): Track project progress and tasks.

## Communication

For team communication and collaboration, please use the following resources:

- [**Slack**](https://app.slack.com/client/T08GZN88TU3): Primary platform for team discussions.
- [**Zoom**](https://lms.unimelb.edu.au/learning-technologies/zoom): For virtual meetings and video conferencing.
- [**Book a Room on Campus**](https://unimelb.emscloudservice.com/web/Default.aspx): Reserve a room for in-person meetings.

## References

- [Node.js](https://nodejs.org/en/)
- [Vue 3](https://vuejs.org/)
- [Ant Design](https://ant.design/)
