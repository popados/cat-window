
<!-- markdownlint-disable MD031 -->
<!-- markdownlint-disable MD032 -->
<!-- markdownlint-disable MD033 -->
<!-- markdownlint-disable MD036 -->
<!-- markdownlint-disable MD041 -->
<div id="top-of-doc"></div>

# Readme File | blog-cat-window | April/11/2026 |

[My Github](https://github.com/popados) | [Jump to End](#end-of-doc)

***

## Specifications

### Tooling

This project now uses Vite for local development and production builds.

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm v9+

### Install dependencies

```bash
npm install
```

### Dev server

```bash
npm run dev
```
Starts Vite at `http://localhost:5173` and opens the browser automatically.

### Production build

```bash
npm run build
```
Outputs optimised assets to `dist/`.

### Preview production build locally

```bash
npm run preview
```

***

### To Do List

- Landing Page
  - sections [x]
    - h2 element
      - font color
      - spacing
    - Write blurb
- About
  - Blurb [x]
  - Styling [x]
  - Paragraphs(?)
- Articles
  - Fix the api
    - get api from news sources
    - display random articles daily
- Blog
  - Post
    - Generate with markdown [x]
    - Styled
    - Expandable [x]
  - History
- Gallery
  - Load random pictures
  - Captions
  - Albums
- Shop
  - Affiliate links
  - Amazon links
  - My recommendation or why suggested
- Facts
  - Store in database or cached
  - Display random everytime it is refreshed
  - Styling
- Events
  - Styling
- Contact
  - Styling

***

### DayNum | x/x/20xx - Today

***

### Day 01 | 4/11/2026 - Saturday

Implemented a new panel-style landing page in the app Home view, matching the cat-gallery brutalist look and listing every original site section.

What the landing page now shows:

Home
About
Articles
Blog
Gallery
Shop
Facts
Events
Contact

Each panel includes a short description and a direct link to the matching anchor in the original site at cat-gallery/index.html.

No lint/compile issues were reported in the edited files.

If you want, I can next make About and Contact views match this same cat-gallery visual style too.

This is what I'm working on today and getting fixed on the site so it can get uploaded to Hostinger.

***

### Day 02 | 4/12/2026 - Sunday

Asking ChatGPT to help me write an about me page that talks about my cats.

The Cat Window is a collection of my pictures of the 6 cats I've owned over my lifetime. A short about my cats section that shows who they were. Blog posts that show rememberance. A shop that will have affiliate links to products required by the cat owner. Articles from other sites that shed light on what your cat does. Random facts about cats for trivia night. Also there is an event list that will show adoptions, shows, and hours of local cat cafes.

Current two are Barnacle and Bean.
Before them Kashmir and Dante.
First we had Laser and Figment.

The first two were a black cat and tuxedo. Following them it was two tuxedo cats. Now we have a tabby and calico.

Laser and Figment were in my life before I was born! They would be a year older than me, making them 37 and 38 if they were alive. We had them since kittens.

Kashmir and Dante were both rescue cats. Kashmir from a rescue foundation where he was standoff-ish except for me. We trained him to calm down and enjoy house life. Dante was found outside. He was just a kitten. We took him in and he was so sweet and a vocal cuddlebug.

Barnacle and Bean are shelter cats. They are 3 and 4 years old now. They are full of personality, especially Barnacle, who will attack you for food when he says it is meal time. Bean loves her water from the sink. She manages to always find a way to snag a drink from the fountain. She also picks bathroom time to enjoy my company.

What to say:
- Human food snacks
- Treats
- Food
- Lifespan
- Health
- Mannerisms
- Photos links

`The Cat Window is a heartfelt blend of gallery, blog, and resource hub dedicated to the lives and memories of six beloved cats. Visitors can explore a personal photo collection, read stories and tributes, discover helpful articles about feline behavior, and browse curated affiliate products for cat owners. The site also features fun trivia, educational insights, and a regularly updated list of local cat-related events, such as adoptions, shows, and cat café hours—bringing together community, knowledge, and remembrance in one place.`

[Affiliate GPT chat](https://chatgpt.com/c/69b7586f-f980-8327-b586-25615933d908)
[About the Cats chat](https://chatgpt.com/c/69db6877-a0a8-8327-a84e-f8d35c0a216f)
[The Cat Window Blurb chat](https://chatgpt.com/c/69db6a62-d514-8325-8528-3200745f99e4)

***

### Day 03 | 4/13/2026 - Monday

Working on readability and other accessibility features.

Looking to check how this site stacks up against other cat blogs.

Time to start SEO next.

TODO:
- Accessibility
  - Readability [x]
  - What kind of colors?
  - How easy is the website to navigate?
- Shop
  - Affiliate links
  - Images
  - Blurb
- Gallery
  - Albums [x]
  - Captions
  - Overlay [x]
- Blog
  - Update stories and pictures
- Facts
  - Saved and randomly loads new ones everytime the page is refreshed
- Events
  - Look at organizations and list their events and registration
- Contact
  - Get the forms to work and have people send feedback
- Articles
  - Pull json and feed it to my website. Must manually change because no node server support.
  - Impressions saved with the data.
- About [x]

***

### Day 04 | 4/15/2026 - Wednesday

Want to keep adding polish to this site. Look at design articles.

Daily Checklist:
- Article (1 to 3)
- Blog (1)
- Cat Facts rotation
- Gallery/Adoption update
- Shop links

Work on determining how I want to set the base site. Look into MySQL for a database to connect up that I can store data for impressions, articles, blogs, links, events, or facts.

***

### Day 05 | 6/16/2026 - Tuesday

Cleaning up the ui today

```markdown
What I changed:

- Improved global typography and page atmosphere:
- Added expressive display/body fonts (Bungee + Space Grotesk)
- Upgraded body background from flat gray to layered gradient
- Improved base line-height/text rendering
File: default.css
- Added a dedicated cleanup layer for component consistency:
- Better spacing rhythm across hero, panels, cards, and footer
- Softer corner treatment on major surfaces
- Cleaner text contrast for content-heavy blocks
- Fixed image sizing behavior in blog post image grids (prevents awkward fixed-width behavior)
- Added consistent transitions and strong focus-visible states for keyboard accessibility
- Improved form focus styling
File: app.css
- Tuned responsive behavior after typography updates:
- Better small-screen heading and control sizing
- Improved footer/mobile spacing
File: responsive.css
- Removed an empty CSS ruleset that triggered diagnostics:

If you want, I can do a second pass that is more opinionated visually (bolder layout/animation changes) while keeping your current content structure:

Subtle refinement only (safe, minimal risk)
Medium redesign (stronger hierarchy and visual personality)
Bold redesign (distinct new visual direction)
```

***

## End of Document

***

[Jump to Top](#top-of-doc)

<div id="end-of-doc"></div>

<details>
<summary>
Notes :
</summary>
</details>
  
