# Dynamic Solvents website QA

This repository is a standalone test copy of the public marketing frontend. It is not deployed. It contains no database, user accounts, workspace source, real form endpoints, or deployment credentials.

The initial scope covers the homepage, services, and public pages used to check navigation and responsive media. Careers, legal, staff, customer and driver routes and submissions are outside this QA copy; they remain with their original implementation. Use synthetic data in all tests.

`npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npx playwright install chromium webkit` and `npm test` run the same core checks locally. GitHub Actions runs these on standard Linux runners. They complement, and never replace, the private platform's release gates.
