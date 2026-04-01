# CLAUDE.md

## Tech Stack

Use the following stack by default unless the project explicitly requires otherwise.

### Frontend

- React with the latest Vite setup
- JavaScript by default unless TypeScript is explicitly requested
- Tailwind CSS by default
- React Router for routing
- TanStack Query for server state
- Redux Toolkit for global client-side state only
- Axios for HTTP requests when a shared client is needed
- Socket.IO client only when real-time features are required
- Vitest for frontend testing
- React Testing Library for component and UI behavior testing

### Backend

- Node.js
- Express
- MongoDB with Mongoose
- Jest for backend testing
- Supertest for API and integration testing
- Socket.IO only when real-time features are required

### Infrastructure and Config

- `.env` for all secrets and environment-dependent configuration
- Root-level `package.json` by default
- Separate `client/` and `server/` directories by default
- Environment-driven API and socket URLs
- Centralized config modules for backend environment access

### Styling

- Tailwind CSS is the default styling system
- Use utility classes directly for simple UI
- Extract repeated patterns into reusable components or helpers
- Only use SCSS or CSS Modules if explicitly requested or clearly justified by the project

### Data and State Rules

- TanStack Query manages all server state
- Redux Toolkit manages only global client state
- Do not duplicate backend data into Redux
- Do not place API calls directly inside UI components
- Keep request logic in `services/`

### Testing Rules by Stack

- Vitest only for frontend tests
- Jest only for backend tests
- Supertest for backend HTTP route testing
- Frontend tests should live under `client/test/`
- Add or update tests when behavior changes

### Real-Time Rules

Only use Socket.IO when real-time behavior is part of the requirement, such as:

- chat
- notifications
- live presence
- live game state
- streaming updates

Do not add Socket.IO by default if the feature does not need it.

### Default Project Structure

```txt
package.json
client/
server/
```

### Frontend Default Structure

```txt
client/
  src/
    app/
    components/
    features/
    hooks/
      queries/
      mutations/
    lib/
    pages/
    routes/
    services/
    utils/
  test/
```

### Backend Default Structure

```txt
server/
  config/
  controllers/
  middleware/
  models/
  routes/
  utils/
```

### Default Stack Rule

If the user does not specify alternatives, always assume this stack.

Do not switch to Next.js, TypeScript, SCSS, Prisma, Firebase, Zustand, or other alternatives unless explicitly requested or clearly required by the project.

---

## Stack Discipline Rule

Stay consistent with the chosen stack across the project.

- Do not mix conflicting patterns without a clear reason
- Do not introduce alternative state libraries when Redux Toolkit and TanStack Query already cover the need
- Do not introduce alternative styling systems unless requested
- Do not introduce alternative backend frameworks unless requested
- Do not switch tooling mid-project without necessity
- Prefer consistency over novelty
