# HMCTS Task Management Frontend

A modern task management interface built with Next.js, TypeScript, and DaisyUI.

## Getting Started

1. **Ensure the [backend API](https://github.com/tkgregory/hmcts-dev-test-backend) is running** on `http://localhost:8080`
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Open your browser** to [http://localhost:3000](http://localhost:3000)


## Testing

Component tests use [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/).

Run tests once:
```bash
npm test
```

Run in watch mode:
```bash
npm run test:watch
```

Tests live in `__tests__/` and cover the two main components:

- **TaskCard** — renders task data, delete button, status select
- **CreateTaskModal** — form fields, cancel, and submit behaviour

## Project Structure

```
__tests__/
├── TaskCard.test.tsx        # Tests for the task card component
└── CreateTaskModal.test.tsx # Tests for the create task modal
app/
├── globals.css              # Global styles and DaisyUI imports
├── layout.tsx               # Root layout with corporate theme
├── page.tsx                 # Main task management interface
├── TaskCard.tsx             # Task card component
├── CreateTaskModal.tsx      # Create task modal component
└── types.ts                 # TypeScript type definitions
```