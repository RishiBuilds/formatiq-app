<h1 align="center">
  <img src="app/favicon.ico" width="36" height="36" alt="" align="absmiddle" />
  Formatiq
</h1>

<p align="center">
  <strong>Format your LinkedIn post right in your browser.</strong><br />
  Paste from ChatGPT, Claude, Gemini or Notion and copy Unicode-formatted text.
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#how-it-works">How it works</a> ·
</p>

---

## Why Formatiq?

Pasting a formatted draft as plain text can strip bold, italics, underline, strikethrough and list structure. Formatiq converts pasted HTML or Markdown into text you can copy, with styles written as Unicode characters.

## Features

- **Rich paste:** accepts HTML (sanitised before parsing) or Markdown.
- **Formatting:** bold, italic, underline, strikethrough, bulleted, numbered and nested lists.
- **Editor:** toolbar, keyboard shortcuts, undo and redo.
- **Live mini converter:** try Markdown without touching your saved draft.
- **Protected text:** URLs, emails, mentions, hashtags, emoji and non-Latin scripts are not restyled.
- **Two copy modes:** styled or plain text.
- **Local drafts:** saved in your browser, with a Clear button.
- **Character counter:** UTF-16 count against a 3,000 limit.
- **Comfort:** light and dark themes, and reduced-motion support.

## Keyboard shortcuts

| Action        | Windows / Linux                    | macOS                            |
| ------------- | ---------------------------------- | -------------------------------- |
| Bold          | `Ctrl` + `B`                       | `Cmd` + `B`                      |
| Italic        | `Ctrl` + `I`                       | `Cmd` + `I`                      |
| Underline     | `Ctrl` + `U`                       | `Cmd` + `U`                      |
| Strikethrough | `Ctrl` + `Shift` + `X`             | `Cmd` + `Shift` + `X`            |
| Undo          | `Ctrl` + `Z`                       | `Cmd` + `Z`                      |
| Redo          | `Ctrl` + `Y` or `Ctrl`+`Shift`+`Z` | `Cmd` + `Y` or `Cmd`+`Shift`+`Z` |

## Getting started

Requires Node.js and npm.

```bash
git clone https://github.com/RishiBuilds/formatiq-app.git
cd formatiq-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm test`      | Run the Vitest suite         |
| `npm run lint`  | Run ESLint                   |
| `npm run build` | Create the production build  |
| `npm run start` | Serve the production build   |

## How it works

1. **Paste:** HTML is sanitised and parsed. Markdown is parsed from plain text.
2. **Convert:** letters are swapped for Unicode lookalikes, underline and strikethrough use combining marks, and lists become `•` or `1.` markers.
3. **Copy:** take the styled or plain version.

Headings, code blocks and tables fall back to plain text.

## Tech stack

Next.js 16.5.3 · React 19.3.1 · TypeScript 5 · Tailwind CSS 4.3.3 · Radix UI · Lucide · next-themes · Sonner · Vitest

## Privacy

Conversion runs in your browser and your post text is not sent to a server. Drafts are stored in `localStorage` on your device. **Clear** deletes the draft.

## License

[MIT](LICENSE)

<p align="center">Built by ✦ RISHI</p>
