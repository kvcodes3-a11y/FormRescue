# FormRescue

A minimal, monochrome demo showing how browser-local autosave can protect partially completed forms from accidental page refreshes.

## Run

Open `index.html` in a modern browser. No build step, packages, or network connection is required.

For a local web server (optional):

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Demonstration

1. Click **Fill both forms** or enter fictional answers manually.
2. Wait until FormRescue shows that the changes have been saved.
3. Click **Refresh page**.
4. See that the unprotected form is empty, then click **Restore draft** on the protected side.
5. Use **Reset demo** to clear saved demo data.

**Important:** This is a prototype using local browser storage, not a browser extension or a complete recovery mechanism for arbitrary websites. Never enter real personal or sensitive information into the demo.

## How it works

- The left form has no autosave logic and resets on refresh.
- The right form debounces edits for 500 ms and stores its three field values in `localStorage`.
- If local storage is unavailable, the app attempts to use `history.replaceState` as a same-tab refresh fallback.
- A detected draft is displayed only after the user clicks **Restore draft**.
- Progress bars show the count of nonempty fields.

## Known limitations

- Edits within the debounce window may be lost if the page closes immediately.
- Browser storage can be disabled, cleared, or unavailable in private browsing.
- The `history.state` fallback is only meant for refreshes in the same tab.
- Data is not encrypted; this demo is only for fictional details.
- Reset requires confirmation and clears the demo's saved data.

## Project structure

```text
index.html                 Standalone app with inline CSS and JavaScript
README.md                  Usage and limitations
LICENSE                    MIT license
.gitignore                 Common local artifacts
vercel.json                Static hosting settings
 tests/smoke.test.mjs      Dependency-free structural smoke tests
```

## Tests

```sh
node --test tests/smoke.test.mjs
```

These tests validate structural invariants; they are **not** a replacement for real browser end-to-end testing.

## Deployment

Import this repository into Vercel as a static site. No build command is needed; `index.html` is the entry point.
