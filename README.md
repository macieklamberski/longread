# Proza

[![npm version](https://img.shields.io/npm/v/proza.svg)](https://www.npmjs.com/package/proza)
[![license](https://img.shields.io/npm/l/proza.svg)](https://github.com/macieklamberski/proza/blob/main/LICENSE)

Typographic styles for long-form text in plain CSS. Proza decides the spacing, the heading scale, line heights, weights, lists, quotes, code and tables. The project sets the base size, the line height, the code font and the colors.

## Usage

```bash
npm install proza
```

Import the stylesheet and put the `prose` class on the element that holds the text:

```css
@import 'proza/prose.css';
```

```html
<article class="prose">…</article>
```

### Settings

Set a variable on the prose element or on any element above it:

```css
.prose {
  --prose-font-size: 1.125rem;
  --prose-leading: 1.5;
  --prose-color-heading: black;
}
```

| Variable<sup>1</sup> | Default | Sets |
| --- | --- | --- |
| `--prose-font-size` | `1rem` | Body text. Every other size and gap follows it |
| `--prose-leading` | `1.6` | Line height of body text. Every gap follows it |
| `--prose-font-code` | `ui-monospace, monospace` | Font of code and keyboard keys |
| `--prose-color-text` | inherited | Body text |
| `--prose-color-strong` | inherited | Links, bold text, terms and table headers |
| `--prose-color-heading` | inherited | Headings |
| `--prose-color-caption` | inherited | Captions |
| `--prose-color-code` | inherited | Text of code |
| `--prose-color-code-bg` | transparent | Background of code and keyboard keys |
| `--prose-color-mark-bg` | the text color at 15% opacity | Background of highlights |
| `--prose-color-border` | the text color | Lines of quotes, tables, rules and keyboard keys |

<sub><sup>1</sup> CSS has no private variables, so the stylesheet also defines a few that aren't listed here. Customize only the ones in this table, which keeps the text coherent between projects.</sub>

Give the font size an absolute unit such as `rem`, and the line height a plain number. An `em` size would make the gaps differ between elements, and a line height with a unit breaks them.

Changing the line height alone makes the whole text denser or looser, since every gap is a fraction of a line.

### Custom blocks

Mark a block of your own, such as an embed, with `data-block`. It gets the same gap as a code block or a quote, smaller inside figures and lists, and none where the text starts or ends:

```html
<div class="embed" data-block>…</div>
```

When the HTML can't be changed, set the margin in CSS. Write it in `:where()`, so Proza can still remove it at the start and the end:

```css
.prose :where(.embed) {
  margin-block: var(--prose-gap-lg);
}
```

Proza calculates the gaps from the font size and the line height, so change those two instead of a gap.

### Exceptions

Everything outside the settings is fixed. For an exception, write a rule such as `.prose h2`, which wins over Proza.

### Tailwind CSS

Import it into the components layer, so utility classes override it. Put your own prose rules in the same layer, since a rule outside any layer wins over every rule in one:

```css
@import 'tailwindcss';
@import 'proza/prose.css' layer(components);
@import './prose.css' layer(components);
```

Proza uses the same class name as `@tailwindcss/typography`, so a project can use one or the other.

### Compact text

`proza/compact.css` adds a `prose-compact` class that halves every gap, for short text such as a card or a summary:

```css
@import 'proza/prose.css';
@import 'proza/compact.css';
```

```html
<div class="prose prose-compact">…</div>
```

### Wide tables

Code in `<pre><code>` scrolls sideways on its own. A wide table needs a wrapper with `data-table`:

```html
<div data-table><table>…</table></div>
```

## Specification

### Line height

Body text defaults to 1.6. Oliver Schöndorfer puts the range for reading text on a desktop [at around 1.5 to 1.6](https://pimpmytype.com/line-length-line-height/) for lines of 60 to 80 characters, with less for shorter lines and for headings. Other sources go lower: Butterick recommends [120% to 145%](https://practicaltypography.com/line-spacing.html), and iA calls [140% a good benchmark](https://ia.net/topics/responsive-typography-the-basics) for screens. A project with a narrow column can lower it.

| Text | Line height |
| --- | --- |
| Body, quotes, tables | `--prose-leading`, 1.6 by default |
| Headings | 1.2 |
| Captions | 1.5 |
| Code blocks | 1.7 |

### Gaps

One line of body text, the font size times the line height, is the unit for every gap. That follows the idea of vertical rhythm, where [the line height is the base unit](https://betterwebtype.com/rhythm-in-web-typography/) for margins and padding. Proza doesn't lock text to a [baseline grid](https://alistapart.com/article/settingtypeontheweb/), which would need every size and gap to add up to whole lines.

| Gap | Lines | Used |
| --- | --- | --- |
| `xs` | 0.25 | Between a term and its definition |
| `sm` | 0.375 | Between list items, inside table cells, between blocks grouped in a figure or a list item |
| `md` | 0.75 | Between paragraphs, under headings, around lists |
| `lg` | 1 | Around code blocks, quotes and media |
| `xl` | 1.25 | Above headings, around tables and rules |

Paragraphs at 0.75 of a line match what Smashing Magazine measured across popular blogs, [0.754 on average](https://www.smashingmagazine.com/2009/08/typographic-design-survey-best-practices-from-the-best-blogs/).

Two rules decide which gap goes where:

- Small gaps group related elements and large gaps separate them.
- A heading has more space above than below, which ties it to the text it introduces.

Gaps are absolute lengths. A margin in `em` would grow under a large heading and shrink around code, because it follows the element's own font size.

### Sizes

Sizes are relative to the body text:

| Element | Size |
| --- | --- |
| `h1` | 1.875 |
| `h2` | 1.5 |
| `h3` | 1.25 |
| `h4` | 1.125 |
| `h5` | 1 |
| `h6` | 0.875, in capitals |
| Quotes and tables | 0.9375 |
| Captions | 0.875 |
| Code and keyboard keys | 0.8 |

### Accessibility

WCAG asks that a page keeps working when a reader raises [the line height to 1.5 and the space after paragraphs to twice the font size](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html). Proza sets no fixed heights on text, so it can grow. With the font size in `rem`, the text also follows the size a reader picked in the browser.
