# Shweta Madde | Portfolio Website

My personal portfolio website. It shows my skills, work experience, projects and education, and has a contact form where visitors can send me a project brief.

**Live site:** https://shwetamadde.netlify.app/

## What's Inside

- Sections for About, Skills, Experience, Projects, Education and Contact
- Dark theme with a navy and orange colour scheme
- Fully responsive for desktop, tablet and mobile
- Mobile menu, and the navbar highlights the section you are viewing
- Sections fade in as you scroll, and the numbers in the stats count up
- Contact form with a live preview of your message and a checklist that fills as you type
- Resume download button

## Contact Form

The form checks everything before sending:

- Name: 2 to 50 characters, letters only
- Email: must be a valid email address
- Topic: one option must be selected
- Message: 20 to 500 characters

There is also a hidden field to catch spam bots.

By default, pressing "Send brief" opens the visitor's email app with the message already filled in. If you want messages to arrive directly in your inbox, create a free form on [Formspree](https://formspree.io) and paste its link into `formEndpoint` at the top of `js/form.js`.

## Built With

- HTML5
- CSS3 (Flexbox, Grid, media queries)
- JavaScript (vanilla, no libraries)
- Google Fonts: Fraunces, Inter and JetBrains Mono

## Folder Structure

```
shweta-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── menu.js          mobile menu and active link
│   ├── animations.js    fade in and count up
│   └── form.js          form validation and preview
└── assets/
    └── Shweta_Madde_Resume.pdf
```

## Run It Locally

No installation needed. Download or clone the project and open `index.html` in your browser.

## Deploy

This is a static site, so it can be hosted for free. On Netlify, go to Add new site, choose Deploy manually and drag the whole project folder in.

## Make It Your Own

- Change the text in `index.html`
- Change the colours at the top of `css/style.css` (they are in the `:root` block)
- Replace the PDF in `assets/` with your own resume and keep the same file name

## Credits

The design idea, layout and content (from my resume) are mine. I used Claude, an AI assistant by Anthropic, to help write and clean up the HTML, CSS and JavaScript, and I tested and edited the result myself.

## Contact

- Email: shwetamadde.dev@gmail.com
- LinkedIn: [shweta-madde](https://linkedin.com/in/shweta-madde)
- GitHub: [Mshweta29](https://github.com/Mshweta29)
