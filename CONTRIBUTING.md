# Contributing

Thank you for your interest in improving SD Digitals CRM. Contributions that improve reliability, accessibility, security, documentation, and maintainability are welcome.

## Development setup

1. Install a current Node.js LTS release and npm.
2. Fork the repository and clone your fork.
3. Install dependencies from the repository root:

   ```bash
   npm run install-all
   ```

4. Create `backend/.env` using the variable names documented in the main README. Use your own development credentials; never commit secrets or real customer data.
5. Start both applications:

   ```bash
   npm run dev
   ```

   The backend normally runs at `http://localhost:5000`; Vite prints the frontend URL in the terminal.

## Checks before opening a pull request

Run the checks relevant to your changes:

**Frontend**

```bash
cd frontend
npm ci
npm run lint
npm run build
```

**Backend**

```bash
cd backend
npm ci
npm test
find . -path './node_modules' -prune -o -name '*.js' -print0 | xargs -0 -n1 node --check
npx prisma validate --schema prisma/schema.prisma
```

The GitHub Actions workflow runs these checks on pushes to `main` and pull requests targeting `main`. Backend API tests use Node's built-in test runner and a test-only configuration, so they do not require real Supabase credentials or modify a live database.

## Pull request guidelines

- Create a focused branch for each change.
- Explain the problem and the approach in the pull request description.
- Include steps to reproduce and verify behavior.
- Add screenshots for user-interface changes when practical.
- Update documentation when setup steps, environment variables, API behavior, or user-facing features change.
- Do not include generated build output, local environment files, credentials, personal data, or unrelated formatting changes.

## Reporting issues

Include the affected area, expected behavior, actual behavior, steps to reproduce, and relevant error messages. Remove tokens, passwords, personal information, and customer data from logs or screenshots before sharing them.

## Security

Please do not publish secrets or exploitable vulnerabilities in public issues. Report security concerns privately through GitHub's repository security reporting options when available.
