# Web & Mobile Accessibility Project

## Overview
This project aims to improve the accessibility of a multi-page website through semantic HTML, ARIA attributes, keyboard navigation, accessible forms, images, tables, and improved contrast. The project follows WCAG 2.1 guidelines to ensure usability for people with visual, cognitive, and motor disabilities.

---

## Exercise 1 – Initial Accessibility Assessment

### Features Not Working as Expected
1. A+/A− buttons for font scaling do not change the font size.
2. Register form has no response after submission.
3. Login form does not respond to user input.
4. "Forgot password" link is non-functional.
5. Many pages link to an empty "under construction" page.

### Features Implemented but Not Fully Accessible
1. Login form error messages are generic ("Please correct the error(s)"); users cannot identify which field failed. Input color changes (red/green) are not sufficient for visually impaired users.
2. Font color is too light, making text hard to read.
3. VoiceOver issues:
   - Images read as "Unlabelled image."
   - A+/A− buttons announced as "A+ button" with no context.
   - Navigation menu cannot be accessed by screen reader.
   - Toolbar placed at the bottom, requiring navigation through all content first.

### Proposed Improvements
1. Add detailed, field-specific error messages.
2. Improve color contrast for readability.
3. Implement functioning font size increase/decrease buttons.
4. Add descriptive ARIA labels for buttons, menus, and images.
5. Enable menu and toolbar navigation via screen readers and keyboard.
6. Move toolbar to the top of the page.

### Structure Changes Without CSS
- CSS removal reveals reliance on visual styling rather than semantic HTML.
- Headings, navigation, and dropdowns lose hierarchy.
- Layout collapses, highlighting lack of progressive enhancement.

---

## Exercise 2 – Accessible Design

### Page Regions
- **index.html:** Header, Navigation, Main, News & Event section, Studies section, Research section, Footer (7 regions)
- **article.html / empty.html:** Header, Navigation, Main, Footer (4 regions)
- **login.html:** Header, Navigation, Main, Login section, Register section, Footer (6 regions)

### Font Size Buttons
- Added `aria-label="Increase font size"` and `aria-label="Decrease font size"` to A+/A− buttons.
- JavaScript implemented to scale root `font-size` (all `rem` units scale accordingly).

### Landmarks
- Replaced generic `<div>` regions with `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>` for semantic structure.

---

## Exercise 3 – Accessible Navigation

### Headings
- Added `<h1>` for site title, `<h2>` for sections, `<h3>` for article titles.
- Previously, styled `<div>` or `<p>` elements were used, which lacked semantic meaning.

### Article Elements
- News cards changed from `<div>` to `<article aria-labelledby="...">`.
- Screen readers now announce article titles immediately on focus.

### Menu Structure
- `<div>` wrappers replaced with `<ul role="menubar">`, `<li role="none">`, and `<ul role="menu">`.
- Added `aria-expanded` for dropdown toggles.
- Keyboard support:
  - `ESC` closes open sub-menu and returns focus.
  - `Space` activates anchor menu items.
  - `TAB` away auto-closes the menu.

### Skip Link
- Added visually hidden `<a class="skip-link" href="#main">` as the first focusable element on every page.

---

## Exercise 4 – Accessible Forms

### Labels and Reading Order
- Replaced pseudo-labels `<p>` with `<label for="...">`.
- Labels now precede `<input>` in DOM for proper screen reader reading order.

### Grouping
- Register form sections wrapped in `<fieldset>` and `<legend>` instead of `<div>`.

### Validation
- `aria-invalid="true"` on failed fields.
- Descriptive error messages per field.
- Error banner uses `role="alert"` and receives focus on submission failure.

---

## Exercise 5 – Accessible Images

### Logo
- Added `alt="Lorem Ipsum Institute of Technology logo"`.

### Article Thumbnails
- All images have descriptive `alt` text.

### Complex Images (Charts)
- Temperature chart wrapped in `<figure>` and `<figcaption>`.
- Short `alt` with `aria-describedby` linking to caption for full description.

---

## Exercise 6 – Accessible Tables

### Table Structure
- Added `<caption>` describing the table content.
- Moved header rows from `<tbody>` to `<thead>` with `<th>` elements.
- Set proper `scope` attributes:
  - `scope="col"` for Year/Century.
  - `scope="colgroup"` for Temperature.
  - `scope="rowgroup"` for century row-span headers.

---

## WCAG 2.1 Coverage

| Criterion | Level |
|---|---|
| 1.1.1 Non-text Content | A |
| 1.3.1 Info and Relationships | A |
| 1.3.2 Meaningful Sequence | A |
| 1.4.3 Contrast Minimum | AA |
| 2.1.1 Keyboard | A |
| 2.4.1 Bypass Blocks | A |
| 2.4.6 Headings and Labels | AA |
| 3.3.1 Error Identification | A |
| 4.1.2 Name, Role, Value | A |

