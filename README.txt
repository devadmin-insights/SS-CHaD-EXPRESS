SS Chad Express LLC website
===========================

Open site/index.html in a browser to view the site. Nothing needs to be installed.

What gets published
  netlify.toml tells Netlify to publish the "site" folder and nothing else.
  Anything outside "site" is kept in the repository but never goes live.

site/                 The live website
  index.html          Home page, with the short "Apply to drive" form
  apply.html          Driver application and the standard forms
  about.html          About us
  css/styles.css      All styling for the three pages
  js/site.js          Carries the home page answers over to the application page
  images/             Web-sized photos used on the pages
  forms/              Driver file forms, split out of DRIVERS EMPLOYMENT FILE.pdf

source/               Working files, not published
  photos/             The original full-size photos
  DRIVERS EMPLOYMENT FILE.pdf
  Contractor Agreement 07-22-16.docx

Before this goes live
  1. The application form does not send anywhere yet. In site/apply.html, find
     data-endpoint="" on the form and put in the address of a form handler
     (Netlify Forms, Formspree, or whatever you prefer).
  2. Replace the bracketed placeholders, for example [TOM: ...], and the sample
     quotes on the home page. Search the three .html files for "[" and "Sample".
  3. The W-4, IL-W-4 and I-9 links go to the official government sites, because
     the copies in the scanned driver file are out of date.
  4. The contractor agreement is not offered as a download, because the copy on
     file has a contractor's details filled in. Add a blank one to site/forms/
     and update the link in site/apply.html if you want it downloadable.
