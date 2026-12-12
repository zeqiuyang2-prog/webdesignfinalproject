# Qiuyang Ze | Web Design Portfolio

I built this one-page portfolio for my web design final at NYU. It presents three class projects through 10 pages and 16 annotated code examples. Each walkthrough pairs a screenshot with a short excerpt and explains how the code produces what you see.

## Getting Started

1. Extract the ZIP and open the `finalproject-Ze` folder.
2. Open [index.html](index.html) in a current browser with JavaScript enabled. Keep the files and folders together. The portfolio needs no build step or package installation.
3. Choose **Beyond the Gate** under **Selected work**. Start with **Random roll**, then select **Result text** to see how the same roll becomes a success or failure. Select the screenshot to open it at full size.

For local testing over HTTP, open a terminal inside `finalproject-Ze` and run this optional command with Python 3 installed.

```sh
python -m http.server 3000 --bind 127.0.0.1
```

On Windows, use `py -m http.server 3000 --bind 127.0.0.1` if Python is available through the Windows launcher. Open [localhost:3000](http://localhost:3000/) and press **Ctrl+C** in the terminal when finished.

### Full feature list

- **Introduction and navigation.** Work and Skills jump to the main sections. The QZ monogram and footer link return to the top.
- **Résumé.** Download the original two-page [PDF](Qiuyang-Ze-Resume.pdf) from the introduction.
- **Animated illustration.** Select the orange geometric graphic to pause or resume its rotating SVG ellipses.
- **Light and dark themes.** The site starts with the device preference. The theme button saves your choice in local storage when available.
- **Responsive layouts.** CSS Grid, Flexbox and media queries adapt the cards, labels and skills section to narrow and wide screens. Project covers zoom on hover.
- **Grid and list views.** Switch between two arrangements of the same three projects. Each button exposes its selected state to assistive technology.
- **Project galleries.** Open a project in a native HTML dialog. Choose a named page or use the previous and next controls. The left and right arrow keys cycle through pages.
- **Code walkthroughs.** An arrow points to the relevant detail in each screenshot. When a page has multiple examples, buttons below the image switch the annotation, code and explanation together.
- **Keyboard access.** Tab moves between controls. Escape closes a gallery and returns focus to the project. Visible focus outlines help track the selection.
- **Motion preferences.** Sections appear as they enter the viewport. Reduced motion skips these effects and starts the illustration paused.
- **Technical skills.** Five rows explain the HTML, CSS, JavaScript, jQuery and Bootstrap techniques used across the projects.
- **Social links.** The footer links to LinkedIn, Instagram and Steam.

## Featured work

| Project | Pages | Examples | What to look for |
| --- | --- | ---: | --- |
| Qiuyang’s Study Group | Home, Schedule, Contact | 4 | Nested Flexbox layouts, table alignment, spanning columns and form values |
| Beyond the Gate | The game, Story, Classes, Races | 6 | Random numbers, jQuery events, conditional feedback, responsive grids and CSS specificity |
| Matcha 101 | Tools, Recipe & quiz, Order | 6 | Bootstrap carousel controls, ScrollSpy, popovers, form validation and product selection |

The portfolio runs on HTML, CSS and plain JavaScript. The jQuery and Bootstrap examples come from the original coursework. The galleries show screenshots and condensed excerpts. The study request and order forms pictured in them do not submit data through this portfolio.

## Editing the project

| File or folder | Purpose |
| --- | --- |
| [index.html](index.html) | Introduction, navigation, project cards, skills, footer and dialog structure |
| [style.css](style.css) | Color themes, typography, layouts, animations and breakpoints |
| [pages.js](pages.js) | Page names, examples, explanations, screenshot names and arrow positions |
| [script.js](script.js) | Gallery controls, theme preference, SVG drawing, animations and layout switching |
| `images/` | Project artwork, backgrounds and social icons |
| `images/screens/` | Screenshots captured from the three homework sites |
| [AGENTS.md](AGENTS.md) | Project rules and grading rubric |
| [FEATURES.md](FEATURES.md) | Implementation and verification checklist |
| [PROMPT_LOG.md](PROMPT_LOG.md) | Original requests and a brief outcome for each |

To adjust an annotation, edit the example’s `point` in `pages.js`. The first number is the percentage from the left edge of the screenshot. The second is the percentage from the top. Keep `pages.js` before `script.js` in the HTML so the gallery data loads first.

## Verification and publishing

Chromium checks covered both layouts at 12 widths from 320 to 1920 pixels, all 16 examples, keyboard navigation, theme persistence, reduced motion and the résumé download.

For a static host, upload `index.html`, `style.css`, `pages.js`, `script.js`, `Qiuyang-Ze-Resume.pdf` and the entire `images/` folder together. Keep the Markdown files private. The prompt log contains local paths and conversation history. Review the résumé and social links before making them public.

Public hosting remains unverified. After deployment, open the public address in a signed-out browser and check the galleries and PDF download.
