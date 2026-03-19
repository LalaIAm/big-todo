# System Patterns: ToDo App

## Architecture Style

- Single-page application (SPA) using React.
- Feature growth path: local component state -> centralized Redux Toolkit store.

## Core UI/State Patterns

- Controlled input for new task entry.
- Immutable task updates (create/toggle/delete).
- Derived task views for filtering (`all`, `active`, `completed`).

## Data Model (Initial)

- `Task`
  - `id` (string)
  - `text` (string)
  - `completed` (boolean)
  - `createdAt` (number or ISO string)

## Component Direction (Initial)

- `App` as shell/container.
- `TaskInput` for add flow.
- `TaskList` for rendering tasks.
- `TaskItem` for toggle/delete actions.
- `TaskFilter` for view selection.

## Evolution Notes

- Keep reducer-friendly action semantics to ease migration to Redux Toolkit.
- Separate presentational and stateful concerns as complexity grows.
