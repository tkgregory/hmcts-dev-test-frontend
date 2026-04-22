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


## Project Structure

```
app/
├── globals.css          # Global styles and DaisyUI imports
├── layout.tsx           # Root layout with corporate theme
├── page.tsx             # Main task management interface
└── types.ts             # TypeScript type definitions
```