# Formatiq

Convert bold, italics, underline, strikethrough, and lists from ChatGPT, Claude, Gemini, or Notion into Unicode text in your browser.

## Problem

Pasting formatted drafts from AI tools or note apps into plain-text fields strips bold, italic, underline, strikethrough, and list structure. Formatiq converts pasted HTML or Markdown into copyable Unicode text and plain-text list markers directly in the browser.

## Features

- **Live mini converter** in the hero to test Markdown input without affecting your saved draft.
- **Full editor workbench** accepting pasted HTML (sanitised before parsing) or Markdown plain text.
- **Unicode formatting** for bold, italic, bold italic, underline, and strikethrough via toolbar buttons or keyboard shortcuts.
- **Lists** converted to bullet (`•`) and numbered (`1.`) plain-text markers, including nested indentation.
- **Protected tokens**: URLs, email addresses, `@mentions`, `#hashtags`, emoji, and non-Latin scripts are left unstyled.
- **Plain-text fallbacks** for headings, code blocks, and tables (`|`-separated rows).
- **Styled and plain-text copy** buttons with clipboard failure fallback guidance.
- **Undo / redo history** and **local draft persistence** in `localStorage` with a **Clear** action.
- **Character counter** displaying UTF-16 code units against a 3,000-character limit.
- **Light and dark themes** via `next-themes` and accessible `radix-ui` controls.
- **Reduced-motion support**, including a Pause/Play control on the supported-sources marquee.

## Keyboard Shortcuts

Verified against `components/ToolSection.tsx`:

| Action        | Windows / Linux                        | macOS                                |
| ------------- | -------------------------------------- | ------------------------------------ |
| Bold          | `Ctrl` + `B`                           | `Cmd` + `B`                          |
| Italic        | `Ctrl` + `I`                           | `Cmd` + `I`                          |
| Underline     | `Ctrl` + `U`                           | `Cmd` + `U`                          |
| Strikethrough | `Ctrl` + `Shift` + `X`                 | `Cmd` + `Shift` + `X`                |
| Undo          | `Ctrl` + `Z`                           | `Cmd` + `Z`                          |
| Redo          | `Ctrl` + `Y` or `Ctrl` + `Shift` + `Z` | `Cmd` + `Y` or `Cmd` + `Shift` + `Z` |

## Tech Stack

Versions from `package.json`:

- **Framework:** `next` `16.5.3`, `react` `19.3.1`, `react-dom` `19.3.1`
- **Styling & UI:** `tailwindcss` `4.3.3`, `tw-animate-css` `1.5.0`, `radix-ui` `1.9.1`, `lucide-react` `1.95.0`, `class-variance-authority` `0.7.1`, `clsx` `2.1.1`, `tailwind-merge` `3.7.3`
- **Theming & Toasts:** `next-themes` `0.4.6`, `sonner` `2.0.8`
- **Tooling:** `typescript` `^5`, `eslint` `^10`, `eslint-config-next` `16.5.3`, `vitest` `5.1.2`

## Setup & Scripts

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

| Script          | Command      | Description                                                  |
| --------------- | ------------ | ------------------------------------------------------------ |
| `npm run dev`   | `next dev`   | Start the development server                                 |
| `npm run lint`  | `eslint`     | Run ESLint                                                   |
| `npm run build` | `next build` | Type-check and create the production build                   |
| `npm run start` | `next start` | Serve the production build                                   |
| `npm test`      | `vitest run` | Configured in `package.json` (no test files currently exist) |

## Privacy

- All conversion runs locally in your browser; pasted content is not sent to a server.
- Drafts are saved in `localStorage` on the current browser and device only.
- Use **Clear** in the workbench to delete the saved draft and empty the editor.

## Accessibility Note

Styled Unicode characters can be misread by screen readers and missed by search. Use them sparingly for visual emphasis, or use the plain-text copy button when accessibility matters most.

## License

Licensed under the MIT License. See [LICENSE](LICENSE).

Built by ✦ RISHI
