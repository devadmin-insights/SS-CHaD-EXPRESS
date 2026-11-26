SS Chad Express LLC website
===========================

Open index.html in a browser to view the site. Nothing needs to be installed.

Pages
  index.html    Home page, with the short "Apply to drive" form
  apply.html    Driver application and the standard forms
  about.html    About us

Folders
  css/styles.css      All styling for the three pages
  js/site.js          Carries the home page answers over to the application page
  images/             Web-sized photos used on the pages
  images/originals/   The original full-size photos
  forms/              Driver file forms, split out of DRIVERS EMPLOYMENT FILE.pdf

Before this goes live
  1. The application form does not send anywhere yet. In apply.html, find
     data-endpoint="" on the form and put in the address of a form handler
     (Formspree, Netlify Forms, or whatever the web host provides).
  2. Replace the bracketed placeholders, for example [PAY RATE] and [TOM: ...].
     Search the three .html files for "[" to find them all.
  3. The W-4, IL-W-4 and I-9 links go to the official government sites, because
     the copies in the scanned driver file are out of date.
  4. The contractor agreement is not offered as a download, because the copy on
     file has a contractor's details filled in. Add a blank one to forms/ and
     update the link in apply.html if you want it downloadable.
