# TaskFlow

A small task board built with **React 18 + TypeScript + Vite**. React 18 Training, Assignment 1 ("the static board").

## Features

- Add, complete (toggle) and delete tasks, using `useState` with immutable updates
- Filter by **All / Active / Done**, with a count of open tasks
- Tasks are saved across reloads by a custom `useLocalStorage` hook
- **Inline title editing**: double-click a task (or press *Edit*). **Enter** or clicking away saves, **Esc** cancels
- Empty-state messages when there are no tasks or no tasks match the filter

## Project structure

```
src/
├── App.tsx                  # Owns task state + add/toggle/delete/edit handlers
├── types/task.ts            # Task and FilterType types
├── hooks/useLocalStorage.ts # useState persisted to localStorage
└── components/
    ├── Header.tsx
    ├── AddTaskForm.tsx
    ├── TaskBoard.tsx        # Filter state, open-task count, empty state
    ├── TaskList.tsx
    └── TaskCard.tsx         # Checkbox, inline edit, delete
```

## Design notes

- **State lives in `App`** and flows down as typed props. Children report changes back through callbacks (`onToggle`, `onDelete`, `onEdit`).
- **Immutable updates**: `[...prev, task]`, `prev.map(...)`, `prev.filter(...)`. Existing arrays and objects are never changed in place.
- **`useLocalStorage`** returns React's own setter, so updater functions (`setTasks(prev => ...)`) work. It saves inside a `useEffect`, so the *resolved* state is always what gets written.
- The filter is UI-only state, so it lives in `TaskBoard`, not in `App`.

## Run locally

```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build
npm run lint
```
