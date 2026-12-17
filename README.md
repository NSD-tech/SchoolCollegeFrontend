# School / College Website — Frontend Only

React.js frontend organized by responsibility using a feature-oriented clean architecture.

## Structure
- `src/app` — router and application-level providers
- `src/components` — reusable UI components
- `src/layouts` — shared site and admin layouts
- `src/pages` — route-level pages
- `src/features` — feature-specific UI, API calls, and validation
- `src/services` — shared Axios client
- `src/hooks` — reusable React hooks
- `src/utils` — shared helpers
- `src/assets` — local images and icons
- `src/styles` — global design tokens and responsive styles

## Run
Requires Node.js and npm.

```bash
npm install
npm start
```

Runs at `http://localhost:3000`.

## Backend integration
Set `REACT_APP_API_BASE_URL` in `.env` to your ASP.NET Core Web API base URL, for example:
`REACT_APP_API_BASE_URL=https://localhost:7001/api`

The homepage uses sample content for display. Admission enquiry, contact, and newsletter forms send requests to the backend. They show an error if the API is unavailable.

## Notes
- This package contains only the frontend. No ASP.NET Core or SQL Server files are included.
- The admin routes are UI placeholders and should be connected to secure backend authentication before production use.
- Create React App is used as requested; it is deprecated for new applications, but this is kept compatible with the requested setup.
