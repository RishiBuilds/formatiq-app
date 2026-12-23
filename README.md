<p align="center">
  <img src="./app/favicon.ico" alt="Formatiq icon" width="48" height="48">
</p>

<h1 align="center">Formatiq</h1>

<p align="center">
  <b>Paste formatted text. Get Unicode styling you can copy anywhere it's supported.</b><br>
  A no-sign-up web app for text from ChatGPT, Claude, Gemini and Notion. Conversion runs in your browser.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/sign--up-not_required-2ea44f" alt="No sign-up required">
  <img src="https://img.shields.io/badge/conversion-in_your_browser-0969da" alt="Conversion runs in your browser">
  <img src="https://img.shields.io/badge/license-MIT-yellow" alt="MIT License">
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#keyboard-shortcuts">Shortcuts</a> ·
  <a href="#setup">Setup</a> ·
  <a href="#privacy">Privacy</a> ·
  <a href="#limitations">Limitations</a>
</p>

---

## Features

|             | What you get                                                            |
| ----------- | ----------------------------------------------------------------------- |
| **Paste**   | Formatted text from ChatGPT, Claude, Gemini or Notion                   |
| **Convert** | Bold, italic, underline, strikethrough, bullet lists and numbered lists |
| **Edit**    | A toolbar and keyboard shortcuts                                        |
| **Preview** | Converted text updates live                                             |
| **Count**   | Output length against a 3,000-character post limit                      |
| **Copy**    | Styled Unicode or plain text                                            |
| **Save**    | A draft kept on your device, removable with **Clear**                   |
| **Themes**  | Light and dark                                                          |

## How it works

```mermaid
flowchart LR
    A["Paste"] --> B{"HTML present?"}
    B -->|"Yes"| C["Sanitise and parse HTML"]
    B -->|"No"| D["Parse Markdown from plain text"]
    C --> E["Convert to Unicode"]
    D --> E
    E --> F["Preview and copy"]
```

- **Left unchanged:** URLs, emails, `@mentions`, `#hashtags`, emoji, Hindi and CJK text.
- **Plain-text fallback:** headings, links, code and tables.
- **Safe paste:** pasted HTML is sanitised before conversion and never rendered raw.

## Keyboard shortcuts

| Action        | Windows / Linux                                                                     | macOS                                                                             |
| ------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Bold          | <kbd>Ctrl</kbd> + <kbd>B</kbd>                                                      | <kbd>Cmd</kbd> + <kbd>B</kbd>                                                     |
| Italic        | <kbd>Ctrl</kbd> + <kbd>I</kbd>                                                      | <kbd>Cmd</kbd> + <kbd>I</kbd>                                                     |
| Underline     | <kbd>Ctrl</kbd> + <kbd>U</kbd>                                                      | <kbd>Cmd</kbd> + <kbd>U</kbd>                                                     |
| Strikethrough | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>X</kbd>                                   | <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>X</kbd>                                  |
| Undo          | <kbd>Ctrl</kbd> + <kbd>Z</kbd>                                                      | <kbd>Cmd</kbd> + <kbd>Z</kbd>                                                     |
| Redo          | <kbd>Ctrl</kbd> + <kbd>Y</kbd> or <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd> | <kbd>Cmd</kbd> + <kbd>Y</kbd> or <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd> |

## Setup

You need Node.js and npm.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Script          | What it does                                    |
| --------------- | ----------------------------------------------- |
| `npm run test`  | Runs the tests                                  |
| `npm run lint`  | Runs the linter                                 |
| `npm run build` | Creates the production build                    |
| `npm run start` | Serves the production build (run `build` first) |

## Privacy

Conversion stays in the browser. Pasted content is not sent to a server.

A draft may be saved in `localStorage` on this device. Use **Clear** to remove it and empty the editor.

## Limitations

- Google Docs paste is not supported or tested.
- Styled Unicode can affect screen readers and search. Use it only when you want the visual formatting.
- The character counter uses JavaScript UTF-16 code units (`string.length`). Whether LinkedIn counts styled Unicode the same way is unverified.
- LinkedIn display, ranking and reach of converted posts have not been tested in this project.
- The browser can block clipboard access. If copy fails, select the preview text and copy it manually.
- Drafts stay on the current browser and device only.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
