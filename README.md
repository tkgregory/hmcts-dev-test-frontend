# HMCTS Task Management Frontend

A modern task management interface built with Next.js, TypeScript, and DaisyUI.

## Features

- **Create Tasks**: Add new tasks with title, description, status, and due date
- **View Tasks**: Display tasks in a clean, card-based layout
- **Update Tasks**: Change task status directly from the interface
- **Delete Tasks**: Remove tasks with confirmation
- **Corporate Theme**: Professional DaisyUI styling with corporate theme

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + DaisyUI
- **State Management**: React hooks

## API Integration

The frontend connects to a REST API running on `http://localhost:8080` with the following endpoints:

- `GET /tasks` - Fetch all tasks
- `POST /tasks` - Create a new task
- `PATCH /tasks/{id}/status` - Update task status
- `DELETE /tasks/{id}` - Delete a task

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** to [http://localhost:3000](http://localhost:3000)

4. **Ensure the backend API is running** on `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
app/
├── globals.css          # Global styles and DaisyUI imports
├── layout.tsx           # Root layout with corporate theme
├── page.tsx             # Main task management interface
└── types.ts             # TypeScript type definitions
```

## Styling

The application uses DaisyUI's "corporate" theme for a professional appearance. The interface features:

- Card-based task display
- Modal forms for task creation
- Responsive grid layout
- Status badges with color coding
- Clean, accessible form controls
