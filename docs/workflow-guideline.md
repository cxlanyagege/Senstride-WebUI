# Workflow Guideline

## Branching Strategy

- **Main Branch (`main`)**: Always contains production-ready code. Only merge tested and reviewed code here.
- **Feature Branches (`feature/<name>`)**: Used for developing new features. Create a branch for each feature.
- **Bugfix Branches (`bugfix/<name>`)**: Used for fixing bugs. Create a branch for each bug fix.

### Branch Naming Convention

- Use clear and descriptive names, e.g., `feature/login-page`, `bugfix/fix-login-error`.

## Commit Messages

- Follow the format: `<type>: <short description>`
  - **Types**: `feat` (feature), `fix` (bug fix), `docs` (documentation), `style` (formatting), `refactor` (code refactoring), `test` (adding tests), `chore` (maintenance).
  - Example: `feat: add login page UI`.

## Pull Request (PR) Process

1. Create a PR from your feature/bugfix branch to `main`.
2. Add a clear title and description of the changes.
3. Assign at least one reviewer.
4. Ensure all tests pass before requesting a review.
5. Address reviewer comments and make necessary changes.
6. Merge the PR after approval.

## Code Review Guidelines

- Reviewers should:
  - Check for code quality, readability, and adherence to guidelines.
  - Ensure the changes are well-tested and do not break existing functionality.
- Use constructive feedback and suggest improvements where necessary.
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
- Schedule regular meetings via Zoom for progress updates.
