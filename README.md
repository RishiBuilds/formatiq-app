<a id="top"></a>

<p align="center">
  <a href="https://github.com/RishiBuilds/formatiq-app">
    <img src="docs/banner.png" alt="Formatiq - browser based Unicode text formatter" width="100%" />
  </a>
</p>

<h1 align="center">
  <img src="app/favicon.ico" width="36" height="36" alt="" align="absmiddle" />
  Formatiq
</h1>

<p align="center">
  <strong>Format text into copyable Unicode right in your browser.</strong><br />
  Paste from ChatGPT, Claude, Gemini or Notion. No account required.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.5.3-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16.5.3" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4.3.3" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-ffd60a?style=for-the-badge" alt="MIT License" /></a>
  <a href="https://x.com/rishitwts_"><img src="https://img.shields.io/badge/Follow-%40rishitwts__-000000?style=for-the-badge&logo=x&logoColor=white" alt="Follow @rishitwts_ on X" /></a>
</p>

<p align="center">
  <a href="#screenshots"><kbd>&nbsp;Screenshots&nbsp;</kbd></a>
  <a href="#features"><kbd>&nbsp;Features&nbsp;</kbd></a>
  <a href="#how-it-works"><kbd>&nbsp;How it works&nbsp;</kbd></a>
  <a href="#keyboard-shortcuts"><kbd>&nbsp;Shortcuts&nbsp;</kbd></a>
  <a href="#setup"><kbd>&nbsp;Setup&nbsp;</kbd></a>
  <a href="#privacy"><kbd>&nbsp;Privacy&nbsp;</kbd></a>
  <a href="#contributing"><kbd>&nbsp;Contributing&nbsp;</kbd></a>
</p>

<br />

## Screenshots

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="docs/hero.png" alt="Landing page with the live mini converter" width="100%" /><br />
      <sub>Landing page and live mini converter</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="docs/editor.png" alt="Editor, LinkedIn preview and Post Check panel" width="100%" /><br />
      <sub>Editor, preview and Post Check panel</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="docs/features.png" alt="Feature grid" width="100%" /><br />
      <sub>Feature bento grid</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="docs/how-it-works.png" alt="Paste, Check and Copy steps" width="100%" /><br />
      <sub>Paste, Check and Copy steps</sub>
    </td>
  </tr>
</table>

## Features

<table>
  <tr>
    <td width="33%" valign="top">
      <b>Rich paste</b><br />
      <sub>HTML (safe inline CSS mapped to semantic tags) or Markdown</sub>
    </td>
    <td width="33%" valign="top">
      <b>Formatting</b><br />
      <sub>Bold, italic, underline, strikethrough, lists and checklists</sub>
    </td>
    <td width="33%" valign="top">
      <b>Post preview</b><br />
      <sub>LinkedIn-style card, mobile/desktop toggle, <code>...more</code> and local profile edit</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <b>Post Check</b><br />
      <sub>Length bar, counts, opening-line and Unicode checks</sub>
    </td>
    <td width="33%" valign="top">
      <b>Protected text</b><br />
      <sub>Links, mentions, hashtags, emoji and non-Latin scripts stay unstyled</sub>
    </td>
    <td width="33%" valign="top">
      <b>Two copy modes</b><br />
      <sub>Styled Unicode or plain text with fixed-width feedback</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" valign="top">
      <b>Editor &amp; history</b><br />
      <sub>Toolbar, emoji picker, shortcuts, undo, redo and clear formatting</sub>
    </td>
    <td width="33%" valign="top">
      <b>Local drafts</b><br />
      <sub>Saved on your device, with a Clear button</sub>
    </td>
    <td width="33%" valign="top">
      <b>Themes &amp; motion</b><br />
      <sub>Light and dark themes, subtle transitions, reduced-motion support</sub>
    </td>
  </tr>
</table>

## How it works

```mermaid
flowchart LR
    A["Paste"] --> B["Sanitise / parse"]
    B --> C["Convert"]
    C --> D["Preview"]
    D --> E["Copy"]
    classDef step fill:#ffd60a,stroke:#000,stroke-width:3px,color:#000
    class A,B,C,D,E step
```

<details>
<summary>Conversion details</summary>

- **Sanitise & parse:** Pasted HTML is sanitised by mapping safe inline CSS (`font-weight`, `font-style`, `text-decoration`) to semantic tags without keeping raw `style` attributes (`lib/editor/sanitize.ts`). Plain-text Markdown pastes are converted to escaped editor HTML (`lib/editor/markdown-html.ts`).
- **Protect:** URLs, emails, `@mentions`, `#hashtags`, emoji and non-Latin graphemes are skipped (`lib/convert/protect.ts`).
- **Convert:** Latin letters and digits are mapped to Unicode lookalikes for bold, italic and bold italic. Underline (`U+0332`) and strikethrough (`U+0336`) use combining marks (`lib/convert/unicode.ts`).
- **Lists & fallbacks:** Lists render as `•` or `1.` markers with two-space nesting. Headings, code blocks and tables fall back to plain text (`lib/convert/render.ts`).

</details>

## Keyboard shortcuts

| Action        | Windows / Linux                        | macOS                                |
| ------------- | -------------------------------------- | ------------------------------------ |
| Bold          | `Ctrl` + `B`                           | `Cmd` + `B`                          |
| Italic        | `Ctrl` + `I`                           | `Cmd` + `I`                          |
| Underline     | `Ctrl` + `U`                           | `Cmd` + `U`                          |
| Strikethrough | `Ctrl` + `Shift` + `X`                 | `Cmd` + `Shift` + `X`                |
| Undo          | `Ctrl` + `Z`                           | `Cmd` + `Z`                          |
| Redo          | `Ctrl` + `Y` or `Ctrl` + `Shift` + `Z` | `Cmd` + `Y` or `Cmd` + `Shift` + `Z` |

## Setup

Requires Node.js and npm.

```bash
git clone https://github.com/RishiBuilds/formatiq-app.git
cd formatiq-app
npm install
npm run dev
```

Open `http://localhost:3000`.

<details>
<summary>Scripts & tech stack</summary>

### Scripts

| Script          | Command      | Description                                |
| --------------- | ------------ | ------------------------------------------ |
| `npm run dev`   | `next dev`   | Start the development server               |
| `npm run lint`  | `eslint`     | Run ESLint                                 |
| `npm run build` | `next build` | Type-check and create the production build |
| `npm run start` | `next start` | Serve the production build                 |

### Tech stack

- **Framework:** `next` `16.5.3`, `react` `19.3.1`, `react-dom` `19.3.1`
- **Styling & UI:** `tailwindcss` `4.3.3`, `tw-animate-css` `1.5.0`, `radix-ui` `1.9.1`, `lucide-react` `1.95.0`, `class-variance-authority` `0.7.1`, `clsx` `2.1.1`, `tailwind-merge` `3.7.3`
- **Theming & toasts:** `next-themes` `0.4.6`, `sonner` `2.0.8`
- **Tooling:** `typescript` `^5`, `eslint` `^10`, `eslint-config-next` `16.5.3`

</details>

## Privacy

> [!NOTE]
> Conversion runs locally in your browser. Pasted content is not sent to a server.

Drafts and optional custom preview profile details (name, headline, and photo resized locally to `256px`) are stored in `localStorage` on your current browser and device only. Use **Clear** in the workbench to delete the saved draft, or **Reset** in **Edit profile** to restore defaults.

<details>
<summary>Limitations</summary>

- Styled Unicode can be misread by screen readers and missed by search. Use it sparingly or copy the plain-text version.
- The character counter measures JavaScript UTF-16 code units (`string.length`).
- Clipboard access can be blocked by browser permissions; if copy fails, select the preview text and copy manually.
- Drafts stay on the current browser and device only.
- Google Docs paste is not specifically supported.

</details>

## Contributing

Found a bug or formatting quirk? Open an issue with the pasted input, actual output and expected result on [GitHub Issues](https://github.com/RishiBuilds/formatiq-app/issues).

---

<p align="center">
  <b>Built by ✦ RISHI</b><br />
  <a href="https://github.com/RishiBuilds">GitHub</a> ·
  <a href="https://x.com/rishitwts_">X (@rishitwts_)</a>
</p>

<p align="center"><a href="#top">Back to top ↑</a></p>
