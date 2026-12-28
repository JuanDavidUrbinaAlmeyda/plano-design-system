# Plano

The design system behind my five demo apps. Think of a drawing set: every app is one sheet. They share the same type, spacing and parts, and each one picks its own five colors.

![The gallery](docs/gallery.png)

| Sheet | App | Color |
| --- | --- | --- |
| TE-01 | Travel expenses | Green |
| KP-02 | Indicators | Blue |
| FT-03 | Field timesheets | Rust |
| VA-04 | Voice assistant | Crimson |
| PF-05 | Portfolio | Graphite |

## See it

You need Node 24 or later.

```sh
npm install
npm run dev
```

The gallery shows every part and lets you switch between the five themes, English and Spanish, and light and dark.

## How it is built

- **React 19 and Tailwind CSS 4.** Tokens live in [src/plano.css](src/plano.css) as Tailwind theme variables. A theme only overrides colors through `data-theme` on `<html>`.
- **One typeface, two widths.** Mona Sans at normal width for text and at 125% for titles and key figures. Sometype Mono is for codes and printed matter.
- **Color has a job.** Green and red mean good and bad, yellow asks a person to look, and a status always has a word next to its color.
- **Dark mode is chosen, not inverted.** It has its own values for every token and changes with `data-mode` on `<html>`.
- **Two languages.** The parts that carry words, such as the menu and the dialogs, have them in English and Spanish.
- **The browser does the hard part.** Dialogs and drawers use `<dialog>`, so focus and Escape work without a library.

## Use it in an app

Each app keeps its own copy, so it can be cloned and run without this repository:

```sh
npm run copy -- ../my-app/web/src/plano
npm run copy -- ../my-app/web/src/plano --check
```

The second command fails if the copy was edited or is out of date. The app also needs the two font packages and `lucide-react`.

Wrap the app in `PrefsProvider` to get the language and mode switches. The first visit follows the browser, and after that the choice is remembered. Without the provider, an app stays in English and light. To avoid a flash of the wrong mode while the page loads, set it before the styles:

```html
<script>
  try {
    var mode = localStorage.getItem('plano-mode');
  } catch {}
  document.documentElement.dataset.mode = mode || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
</script>
```
