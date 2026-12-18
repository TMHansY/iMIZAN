# iMIZAN
Tunku Muhsin & Shamsul Kamal

An online examination platform for managing courses, assessments, and results. iMIZAN provides separate workspaces for administrators, lecturers, and students, with browser-based proctoring and lecturer review of exam attempts.

The interface supports responsive layouts and a persistent light/dark theme.

## Contents

- [Features](#features)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [First-time setup](#first-time-setup)
- [Development commands](#development-commands)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Features

| Workspace | Capabilities |
| --- | --- |
| Administrator | Approve accounts, reset user passwords, manage users and courses, assign lecturers, and view platform statistics. |
| Lecturer | Create and edit exams, manage questions and enrollment requests, review results and proctoring logs, and set pass/fail decisions. |
| Student | Apply to courses, take available exams, view released results, and review answers when permitted. |

- **Configurable assessments:** multiple-choice questions, question images, time limits, availability windows, attempt limits, optional back navigation, and question/option randomization.
- **Proctoring support:** camera readiness checks, face and person detection, phone detection, tab inactivity tracking, and screenshot logs.
- **Result review:** automatic scoring, lecturer overrides, and controls for releasing results to students.
- **Account access:** email or ID-number login, administrator approval, and role-specific navigation.
- **Appearance:** light and dark modes, a visible theme toggle, and a locally saved preference.

Proctoring flags provide context for lecturer review; they do not establish misconduct on their own.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Material UI, React Router, Redux Toolkit / RTK Query |
| Forms | Formik, Yup |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT cookies, bcrypt |
| Proctoring | TensorFlow.js, COCO-SSD, face-api, react-webcam |
| Image storage | Uploadcare |
| Frontend tooling | Create React App, Jest, React Testing Library |

## Getting started

### Prerequisites

- Node.js and npm installed locally. The repository does not currently pin a Node.js version.
- Git, or a downloaded copy of the repository.
- A MongoDB database, either local or hosted on MongoDB Atlas.
- An Uploadcare project for question images and proctoring screenshots.
- A webcam and browser camera permission to use the proctored exam workflow.

### 1. Clone and install

```bash
git clone https://github.com/TMHansY/iMIZAN.git
cd iMIZAN
npm install
npm install --prefix frontend
```

Both the root and frontend dependencies are required. The face-detection packages are already included in the frontend dependencies.

### 2. Configure the application

Copy the root environment template:

```bash
cp .env.example .env
```

Alternatively, duplicate `.env.example` in your file manager and rename the copy to `.env`.

Set the values in the new file:

```dotenv
PORT=5050
NODE_ENV=development
MONGO_URL=mongodb://127.0.0.1:27017/imizan
JWT_SECRET=replace_with_a_randomly_generated_secret
```

Use your Atlas connection string instead of the local MongoDB URL if applicable. Include a database name, configure database credentials and network access, and URL-encode special characters in the username or password.

Generate a JWT secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Paste the output into `JWT_SECRET`. Keep `.env` out of version control.

Configure Uploadcare as described in [Configuration](#configuration) before using image uploads.

### 3. Start development servers

```bash
npm run dev
```

| Service | Local address |
| --- | --- |
| Frontend | http://localhost:3000 |
| Backend | http://localhost:5050 |

The frontend development server proxies API requests to port `5050`. If you change the backend port, also update the `proxy` value in [frontend/package.json](frontend/package.json).

## Configuration

### Backend environment variables

Set these in the root `.env` file:

| Variable | Purpose |
| --- | --- |
| `PORT` | Backend port; defaults to `5050` when unset. |
| `NODE_ENV` | Use `development` locally or `production` to serve the frontend build through Express. |
| `MONGO_URL` | MongoDB connection string. Required. |
| `JWT_SECRET` | Secret used to sign authentication tokens. Required. |
| `TELEGRAM_BOT_TOKEN` | Telegram bot token used for admin registration alerts. Optional. |
| `TELEGRAM_ADMIN_CHAT_ID` | Comma-separated Telegram user or group chat IDs that receive registration and enrollment alerts. Optional. |
| `EMAILJS_SERVICE_ID` | EmailJS email service connected to a mailbox. Optional. |
| `EMAILJS_TEMPLATE_ID` | EmailJS template used for account approval messages. Optional. |
| `EMAILJS_PUBLIC_KEY` | EmailJS public key. Optional. |
| `EMAILJS_PRIVATE_KEY` | EmailJS private key; keep it server-side. Optional. |

When both Telegram values are set, the backend sends a message after a student or lecturer registration is saved and when a student applies to a course. Create a bot with Telegram's @BotFather. Each recipient must start a private chat with the bot; for a group, add the bot to the group. Set `TELEGRAM_ADMIN_CHAT_ID` to one or more chat IDs separated by commas (spaces are allowed), for example `729086720,-5587776468`, in Render's environment settings (and in `.env` locally). The alert is best effort: a Telegram outage does not prevent registration or enrollment.

When all four EmailJS values are set, the backend emails users after their account is approved, including bulk approvals. Create an EmailJS service connected to an email mailbox and a template with `{{to_email}}` as the recipient, `{{user_name}}` in the message, and `{{user_role}}` as the account role. Enable the account's private key in EmailJS security settings. Add the four values to Render's backend environment (and `.env` locally); never add the private key to frontend settings. The free EmailJS plan allows 200 requests per month, and notices are best effort: an email provider issue does not undo approval.

### Frontend API address

`REACT_APP_BACKEND_URL` sets the backend origin for frontend API requests. For the local proxy setup, leave it unset. For a separately hosted backend, set it in `frontend/.env` or the frontend build environment:

```dotenv
REACT_APP_BACKEND_URL=https://your-api.example.com
```

Restart the frontend development server or rebuild after changing this value. Frontend environment variables are included in the browser bundle; do not place private credentials there.

### Uploadcare

Image uploads use [frontend/src/utils/uploadcareClient.js](frontend/src/utils/uploadcareClient.js). Set its `publicKey` and `baseCDN` to your own project's values:

```js
export const uploadcareClient = new UploadClient({
  publicKey: 'YOUR_PUBLIC_KEY',
  baseCDN: 'https://YOUR_PROJECT_CDN_DOMAIN',
});
```

This client is shared by question-image uploads and proctoring screenshots. The public key is intended for browser use; private Uploadcare credentials do not belong in this file.

### Account notifications

The application does not send email. Account approvals and rejections take effect immediately; administrators communicate decisions through their institution's usual channels. No email provider or verified domain is required.

### Password recovery

The **Forgot password?** link on the login page explains how to contact the institution's administrator. After verifying the person's identity, an administrator opens **Account Management → Reset password**, enters and confirms a new password, and confirms with their own administrator password.

The password is hashed before storage, and the user's existing sessions lose API access. Roles and account approval status are preserved. Share the replacement password privately and ask the user to sign out, sign in again, and choose their own password in account settings. Avoid resetting passwords during active exams. Administrators change their own password in account settings; if the only administrator is locked out, recovery requires the database operator.

## First-time setup

New registrations require administrator approval before login. The registration screen offers student and lecturer roles; there is no administrator bootstrap script.

For a new database that you administer:

1. Register your own account through the application.
2. In MongoDB Compass, Atlas, or `mongosh`, locate that account in the `users` collection of the application's database.
3. Set `role` to `admin`, `isApproved` to `true`, and `hasBeenApproved` to `true`.
4. Sign in with that account to manage subsequent registrations.

For example, after selecting the correct application database in `mongosh`:

```js
db.users.updateOne(
  { email: 'your-admin@example.com' },
  { $set: { role: 'admin', isApproved: true, hasBeenApproved: true } }
);
```

Replace the email with the account you registered. Its password should remain the hash created by the application.

A typical workflow is:

1. An administrator approves lecturer/student accounts and creates a course assigned to a lecturer.
2. A student applies to join the course; the assigned lecturer or an administrator can review the application. When Telegram is configured, the admin chat receives a pending-enrollment alert.
3. The lecturer creates an exam and adds its questions.
4. The enrolled student completes the camera check and takes the exam within its availability window.
5. The lecturer reviews results and proctoring logs, makes any required decision, and releases results.

### Leaving or resuming an exam

The camera check loads and warms up the proctoring models before a new timed attempt starts. Progress messages and retry controls are shown during preparation. The prepared models are reused for later exams in the same open page; a full reload needs preparation again. An existing attempt keeps its original deadline while preparing, and an already-expired attempt can finalize without loading the models. Detection runs sequentially, with a pause between completed passes, so slow inference does not accumulate overlapping runs.

Starting an exam reserves an attempt on the server. Answers, question position, and available proctoring data are saved as progress changes. Browser Back and in-app navigation show a leave confirmation; refresh and tab-close actions use the browser's standard warning where supported.

Returning resumes the same attempt with the original deadline. The timer keeps running while the student is away, and the deadline cannot extend beyond the exam's closing time. After expiry, the server rejects further answer changes and submission uses the last saved answers. If the browser was closed, the result is finalized when the student returns and submits the saved attempt; there is no background expiry worker.

The new attempt flow requires matching frontend and backend versions. Deploy between exam sessions: older open clients do not carry the attempt ID required by the updated submission endpoint.

## Development commands

Run these from the repository root:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the backend and frontend together. |
| `npm run server` | Start the backend with Nodemon. |
| `npm run client` | Start the frontend development server. |
| `npm start` | Start the backend without automatic reload. |
| `npm run build --prefix frontend` | Build the frontend into `frontend/build`. |
| `npm run build` | Install frontend dependencies, then build the frontend. |
| `npm test` | Run backend and frontend tests once. |
| `npm run test:backend` | Run account decisions, authentication, password reset, and exam-attempt regression tests. |
| `npm run test:frontend` | Run theme, dialog, password recovery, and exam-navigation tests. |
| `npm run lint` | Check frontend source with ESLint; warnings fail the check. |

Backend tests use Node’s built-in test runner and mock database operations; they do not connect to your database. Frontend tests cover theme preferences, contrast, dialog sizing, exam navigation, and resume/submission behavior. These checks are not a full end-to-end test suite.

### Frontend build compatibility

Development and production builds use `react-app-rewired` with [frontend/config-overrides.js](frontend/config-overrides.js). The overrides treat Face API's browser bundle as an ES module and skip only the missing source map referenced by COCO-SSD 2.2.3. Other source maps and build warnings remain enabled.

Before starting or building, [frontend/scripts/patch-build-tools.cjs](frontend/scripts/patch-build-tools.cjs) updates the deprecated `fs.F_OK` call in the installed CRA utility to `fs.constants.F_OK`. This runs again after a fresh dependency install. Review these compatibility fixes when upgrading the affected packages.

To refresh the browser compatibility data, run `npx update-browserslist-db@latest` from `frontend`, then review the lockfile change and rebuild. Dependency security findings from `npm audit` are separate from these build warnings.

## Project structure

```text
backend/
  config/          Database connection
  controllers/     Request handlers and business logic
  middleware/      Authentication and error handling
  models/          Mongoose schemas
  routes/          API routes
  utils/           Tokens, email, and ownership helpers
  server.js        Express entry point
frontend/
  public/models/   Face-detection model assets
  src/
    components/    Shared UI components
    context/       Theme and proctoring state
    layouts/       Navigation and page layouts
    slices/        Redux state and API definitions
    theme/         Colours, typography, and component styles
    utils/         Shared clients and utilities
    views/         Authentication and role-specific screens
.env.example       Backend configuration template
```

## Deployment

For an Express-hosted frontend:

1. Install root and frontend dependencies.
2. Run `npm run build --prefix frontend`.
3. Set `NODE_ENV=production` and the required backend environment variables.
4. Run `npm start` from the repository root.

Express serves `frontend/build` in production. For a separate frontend deployment, set `REACT_APP_BACKEND_URL` before building and update the allowed origins in [backend/server.js](backend/server.js).

Authentication uses an HTTP-only session cookie. In development it uses `SameSite=Lax` without `Secure` so it works over plain HTTP, including a phone connected to the same Wi-Fi at the frontend's LAN address. Production uses `Secure` and `SameSite=None`, so deploy behind HTTPS. Camera access also requires a browser-supported secure context; a plain HTTP LAN address may not allow camera access on some phones.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Backend fails to connect to MongoDB | Check `MONGO_URL`, database credentials, and Atlas network access or the local MongoDB service. |
| Login reports pending approval | Have an administrator approve the account. For a fresh database, follow [First-time setup](#first-time-setup). |
| Login succeeds but protected requests fail | Inspect the browser's cookie warnings and network requests. Verify API origin, allowed CORS origins, and whether the JWT cookie is stored and sent. |
| Backend port is already in use | Stop the conflicting service or update `PORT` and the frontend proxy together. |
| Camera check fails | Allow camera access, close other applications using the webcam, and check browser permissions and the page's secure context. |
| Images fail to upload or load | Verify the Uploadcare public key and CDN domain in the shared upload client; inspect failed upload requests. |
| Proctoring models fail to load | Check requests to `/models` and external model resources. Ensure the model files in `frontend/public/models` are included in the frontend deployment. |
| Theme changes do not persist | Browser storage may be blocked or cleared. The toggle still works for the current session. |

When reporting an issue, include the relevant screen, steps to reproduce, expected and actual behavior, and sanitized browser/server errors. Remove credentials and student data from logs or screenshots before sharing them.

## Contributing

Open an issue to discuss substantial changes. For pull requests, describe the problem, the change, and how it was checked. Include screenshots for UI changes where helpful, and check both themes and mobile layouts.

Run the frontend tests and production build before submitting. Keep unrelated changes separate and do not commit secrets or generated build files.

## License

The root `package.json` declares `ISC`. A standalone license file is not currently included in the repository.
