# Senstride

A front-end project which visualizes and analyzes data for fall risk assessment. Designed to support clinicians and researchers in reducing falls among the elderly.

For demonstration of the project, please refer to the following video:
[Demo Video](https://youtu.be/bgIT1NWHCbk).

If you would like to see the project in action, you can visit the [Live demo](https://cxlanyagege.github.io/).

Refer to our [Wiki](./docs/Exported_wiki/Home.md) to learn more about the project, including its features, architecture, and development process.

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
|   ├── Demo_video                    # Prototype and demo during active development
│   ├── Diagrams/                     # Diagrams of the project
│   ├── Export_wiki/                  # Exported GitHub Wiki
│   ├── img/                          # Images
│   ├── Research_doc/                 # Research documents
|   ├── workflow-guideline.md         # Workflow Guideline (Version Control Plan)
├── finalpresentation/                # Final presentation slides and demo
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
  - [**Exported Wiki**](./docs/Export_wiki/): Exported version of the GitHub Wiki for offline access.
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
