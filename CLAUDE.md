# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Node.js is at D:\New Folder\ — always export PATH first
export PATH="/d/New Folder:$PATH"

# Dev server
npm run dev

# Type check (no emit)
npx tsc --noEmit

# Production build
npm run build

# Preview built output
npm run preview
```

## Architecture

This is a single-page bullet journal (手账) style todo app — no router, no pages, no context provider.

### State management: single-hook, props-down

`useTodos()` in `src/hooks/useTodos.ts` owns all todo state and is consumed only by `App`. It returns action callbacks (`addTodo`, `addTodos`, `toggleTodo`, `deleteTodo`, `clearDone`) and derived data (`filteredTodos`, `stats`). Callbacks are wrapped in `useCallback`, derived values in `useMemo`.

`useApiKey()` in `src/hooks/useApiKey.ts` manages the DeepSeek API key with priority: `VITE_DEEPSEEK_API_KEY` env var > localStorage > unset.

No React Context — props only pass 2 levels deep at most.

### Component tree

```
App (hooks: useTodos + useApiKey)
├── Clipboard → Notebook (decorative wrappers, ResizeObserver for paper lines)
│   ├── Header (date + title + settings button via children)
│   ├── ApiKeySettings (conditional, shown when openSettings called)
│   ├── Stats (pure: total/done/todo badges)
│   ├── TagFilter (pure: tag buttons row)
│   ├── TodoInput (owns input text state, integrates AiBreakdown button)
│   │   └── AiBreakdown (calls DeepSeek API, loading/error states)
│   ├── TodoList → TodoItem[] (or EmptyState when no items)
│   └── Footer (clear-done button, shown only when hasDoneItems)
```

### CSS: single file by design

All styles live in `src/App.css` (~500 lines). The visual design relies on overlapping `position: absolute` layers (`.paper-lines`, `.margin-line`, `.washi`, `.content`) with explicit `z-index` values. A single file keeps the stacking context visible in one place. CSS variables are defined in `:root` in `src/index.css`.

### API integration (`src/api/deepseek.ts`)

Calls DeepSeek's OpenAI-compatible endpoint (`https://api.deepseek.com/v1/chat/completions`). System prompt instructs the model to return `{"subtasks": [...]}` in JSON. The function `breakdownTask(text, apiKey)` is called directly from the browser — no backend proxy.

### Data model

```ts
interface TodoItem {
  id: number;       // Date.now()
  text: string;
  done: boolean;
  tag: string;      // '工作' | '生活' | '学习' | '其他'
}
```

Tag constants are in `src/utils/tags.ts`. New items are prepended (newest first). The `addTodos` method offsets IDs by index (`Date.now() + i`) to avoid collisions.

### localStorage keys

- `journal_todos` — todo array (persisted by `useEffect` in useTodos)
- `deepseek_api_key` — user's API key (managed by useApiKey)
