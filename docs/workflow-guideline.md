# Workflow Guideline (Version Control Plan)

## Tools

- **Version Control System**: Git
- **Repository Hosting**: GitHub
- **Branching Model**: Git Flow

## Branching Strategy

- **Main Branch (`main`)**: Always contains production-ready code. Only merge tested and reviewed code here.
- **Development Branch (`dev`)**:
  - Used for integrating features and bug fixes before merging into `main`.
  - All feature branches are merged here first.
- **Feature Branches (`feature/<name>`)**: Used for developing new features. Create a branch for each feature.
- **Bugfix Branches (`bugfix/<name>`)**: Used for fixing bugs. Create a branch for each bug fix.

### Branch Naming Convention

- Use clear and descriptive names:
  - `feature/<feature-name>` (e.g., `feature/login-page`)
  - `bugfix/<bug-name>` (e.g., `bugfix/fix-login-error`)

## Commit Messages

- **Commit Frequency**: Commit often with meaningful changes.
- **Commit Message Format**:
  - `<type>: <short description>`
  - **Types**: 
    - `feat` (new feature)
    - `fix` (bug fix)
    - `docs` (documentation changes)
    - `style` (formatting, no code changes)
    - `refactor` (code restructuring)
    - `test` (adding or updating tests)
    - `chore` (maintenance tasks)
  - **Example**: `feat: add login page UI`

## Pull Request (PR) Process

1. Create a branch for your changes.
2. Push the branch to the remote repository.
3. Open a Pull Request (PR) to merge your branch into `dev` or `main`.
4. Add a clear title and description of the changes.
5. Assign at least one reviewer.
6. Ensure all tests pass before requesting a review.
7. Address reviewer comments and make necessary changes.
8. Merge the PR after approval.

## Conflict Resolution

- Always pull the latest changes from the target branch before starting work.
- Resolve conflicts locally before pushing changes.
- Communicate with the team if conflicts are complex.

## Tagging and Releases

- Use Git tags to mark releases.
- Tag format: `v<major>.<minor>.<patch>` (e.g., `v1.0.0`).
- Create a release on GitHub for each tagged version.
- At the end of each Sprint, generate a release tag from main branch
  - Example: `COMP90082_2025_SM1_SE_Redback_RL_SPRINT1`

## Backup and Recovery

- The repository is hosted on GitHub, which provides automatic backups.
- Ensure local changes are pushed to the remote repository regularly.

## Code Review Guidelines

- All PRs must be reviewed by at least one team member.
- Reviewers should:
  - Check for code quality and adherence to guidelines.
  - Ensure the changes are well-tested and do not break existing functionality.
  - Provide constructive feedback.
- [Automated Code Review (GPT4o)](https://canvas.lms.unimelb.edu.au/courses/210341/external_tools/701)

## Testing

- Write unit tests for all new features and bug fixes.
- Run tests locally before pushing changes.
- Ensure all tests pass in the CI pipeline.

## Deployment

- Deployment to production is handled by the team lead or a designated member.
- Ensure all changes are tested and approved before deployment.

## Communication

- Use Slack for daily communication and quick updates.
- Use GitHub Project (Issues) to track tasks, bugs, and feature requests.
