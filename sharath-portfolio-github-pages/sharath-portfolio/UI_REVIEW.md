# UI and Code Review

## Overall assessment

The page already has a distinctive visual direction, strong writing, and useful interactive sections. It did not need a framework. The most valuable improvements were correcting interaction behavior, preserving contrast, improving keyboard accessibility, and separating the large single file into maintainable assets.

## Cursor finding: the reported issue was real

The original custom cursor applied `mix-blend-mode: difference` to both the small dot and the large hover ring. The hover ring also expanded to 70 pixels and added a translucent fill.

That combination did not merely make the cursor visible. It changed the apparent color of the button, text, or chat bubble underneath the ring. On dark controls and messages, the result could look faded, inverted, or “diluted.” The effect also varied by browser and by the exact background color.

### Correction

- The tiny center dot retains a difference blend because its affected area is very small.
- The large ring now uses normal compositing.
- The ring uses a light surface, dark outline, white outer edge, and shadow to remain visible on both light and dark elements.
- The text inside the expanded cursor uses the normal ink color.
- The cursor is not shown until the first pointer movement.
- It is enabled only for devices that report both hover support and a fine pointer.

## Cursor flicker finding

The original code listened for `mouseover` and `mouseout` on the document. `mouseout` fires when the pointer moves between child elements inside the same button, such as moving from a button's text to its icon. That could repeatedly remove and re-add the cursor state.

### Correction

The updated code uses delegated pointer events and checks `relatedTarget`. Moving within one interactive element no longer resets the cursor.

## Message and button contrast

The large blend-mode cursor was the main reason content looked washed out. The chat styling also needed explicit inheritance for content inside a dark user bubble.

### Correction

- User messages preserve light text for nested links, bold text, labels, and lists.
- Suggested-question chips gain a visible background change on hover.
- The send button keeps an explicit light foreground on its petrol hover background.
- Problem headers receive a subtle hover background instead of relying only on border changes.

## Assistant dialog

The original assistant panel was visually hidden with opacity and `pointer-events`, but its controls could remain reachable through keyboard navigation. Focus was not trapped in the dialog, and focus was not restored to the opening control.

### Correction

- The closed dialog uses the `hidden` attribute.
- The dialog has `aria-modal` and a labelled title.
- Focus moves to the input when opened.
- Tab and Shift+Tab remain inside the open dialog.
- Escape closes the dialog.
- Focus returns to the button that opened it.
- The message thread is exposed as a polite live log.
- The launcher reports its expanded state.

## Accordions and tabs

The original controls worked with a mouse but did not expose their state or tab relationships to assistive technology.

### Correction

- Accordion buttons now report `aria-expanded` and `aria-controls`.
- Closed accordion content uses `aria-hidden` and `inert`.
- Tab lists, tabs, and tab panels receive the appropriate roles and relationships.
- Arrow keys, Home, and End can move between tabs.
- Only the selected tab remains in the normal Tab sequence.

## User-entered assistant text

The original user bubble used `innerHTML` after replacing only the `<` character. The content was unlikely to be exploitable in its existing form, but text-only rendering is simpler and safer.

### Correction

Visitor questions now use `textContent`. Only trusted, hand-authored assistant answers use HTML.

## Contact form

The form intentionally opens a local email client and does not submit data to a server. The interaction is privacy-friendly but depends on the visitor having a configured mail application.

### Correction

- Inputs now have accessible names.
- Common autocomplete hints were added.
- Status text is announced through `role="status"`.
- Buttons that do not submit a form explicitly use `type="button"`.

## File organization

The original document contained all markup, styles, content data, and behavior in one large HTML file. That works, but it makes review and future edits harder.

### Correction

The project is now separated into:

```text
index.html
assets/css/styles.css
assets/js/main.js
```

This remains framework-free and is directly supported by GitHub Pages.

## Removed text

The footer phrase below was removed as requested:

```text
hand-written HTML, no framework
```

## Recommended next improvements

These were not necessary for the current correction, but they would be valuable in a later iteration:

1. Add a compact mobile navigation control instead of hiding the section links below 880 pixels.
2. Add a real project link and repository link to the workflow-builder case study.
3. Add a downloadable résumé only when the public version is current and intentionally public.
4. Add an Open Graph image, canonical URL, and `og:url` after choosing the final Pages URL.
5. Improve the static assistant matcher to tokenize words instead of relying mainly on substring checks.
6. Add automated HTML, CSS, JavaScript, and accessibility checks in GitHub Actions.
7. Consider self-hosting font files only when licensing, repository size, and caching are handled correctly; otherwise retain the current system-font fallbacks.

## Verification performed

- JavaScript syntax checked with Node.js.
- HTML parsed and checked for duplicate IDs.
- Local CSS and JavaScript references checked for existing files.
- Footer phrase confirmed removed.
- Relative asset paths confirmed for both root and project GitHub Pages URLs.
