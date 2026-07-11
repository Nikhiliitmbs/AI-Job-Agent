# Branching Strategy

## Recommended Branches

- main: production-ready code
- develop: integration branch for ongoing work
- feature/*: new features
- bugfix/*: bug fixes
- hotfix/*: urgent production fixes
- chore/*: maintenance and tooling updates

## Workflow

1. Create a feature branch from develop.
2. Make small, focused commits.
3. Open a pull request into develop.
4. Merge after review and passing CI.
5. Merge develop into main for releases.

## Naming Examples

- feature/job-search-ui
- bugfix/health-check-crash
- chore/update-readme
