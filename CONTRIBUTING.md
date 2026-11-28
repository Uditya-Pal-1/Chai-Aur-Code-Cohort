# Contributing to Chai Aur Code Cohort

Thank you for contributing to this collaborative learning repository. This project is a personal learning archive for the Chai aur Code Web Development Cohort, so contributions should improve clarity, correctness, and the learning experience for everyone.

## Ways to contribute

- Fix typos, broken links, formatting issues, and outdated commands
- Improve README files and add missing setup instructions
- Add session notes, summaries, or explanations for weekly work
- Share small project ideas, debugging tips, or reusable patterns
- Report bugs in example code or documentation
- Suggest improvements to project structure or navigation

Please avoid adding large generated files, secrets, credentials, personal data, or `node_modules` folders.

## Before you start

1. Fork the repository.
2. Create a descriptive branch:

   ```bash
   git checkout -b docs/improve-week-readme
   ```

3. Keep each pull request focused on one topic.
4. Test commands and links before submitting.

## Project setup

This repository contains many independent weekly exercises and projects. Most folders do not require a root-level install. Open the specific week or project folder, then follow the README or `package.json` scripts for that project.

For Node.js projects, common commands are:

```bash
npm install
npm run dev
```

Some projects use `pnpm`, Docker, Prisma, MongoDB, PostgreSQL, or other services. Check the relevant folder README before running commands.

## Commit style

This repository follows [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).

Examples:

```text
docs: complete week 21 deployment readme
fix: correct API endpoint in week 22 backend guide
docs: update contributing guidelines
```

Use one of these prefixes where appropriate:

- `feat:` for new content or examples
- `fix:` for corrections
- `docs:` for documentation changes
- `chore:` for maintenance tasks
- `style:` for formatting-only changes

## Pull request process

1. Fork the repository and create a branch from `main`.
2. Make focused changes.
3. Commit using a clear Conventional Commit message.
4. Push your branch and open a pull request against `main`.
5. Include a short description of what changed and why.
6. Link related issues when applicable.

For documentation changes, verify that:

- Relative links point to existing files or folders
- Commands match the project scripts
- Environment variables are documented without real secrets
- Folder names with spaces or special characters are linked correctly

## Code style

- Prefer clear, beginner-friendly explanations.
- Keep examples small and runnable.
- Match the existing documentation style for each week.
- Do not commit `.env` files, API keys, passwords, or private credentials.
- Do not commit `node_modules`, build output, or large generated assets unless they are intentionally part of the course material.

## Reporting issues

If you find a typo, broken command, wrong link, or unclear explanation, open an issue with:

- the affected file or folder
- what is incorrect or unclear
- what you expected instead
- any relevant command output

## License

By contributing, you agree that your contributions will be licensed under the repository's [ISC License](LICENSE).
