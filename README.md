# Siddhant Dwivedi | Portfolio

A responsive personal portfolio website to showcase my projects, skills and education. Built with React, Vite and Tailwind CSS.

🔗 **Live site:** [siddhant-dwivedi.vercel.app](https://siddhant-dwivedi.vercel.app)

---

## About

I'm Siddhant, an MCA student at GL Bajaj Institute of Technology and Management, Greater Noida. I enjoy building clean, responsive web experiences and I'm looking for software developer internship opportunities.

## Features

- Fully responsive design with a mobile menu
- Smooth scrolling between sections
- Sections: Hero, About, Projects, Skills, Education, Contact
- Working contact form that sends messages straight to my inbox
- Downloadable resume
- All content kept in one data file, so updates are quick

## Tech Stack

| Area            | Tools                        |
| --------------- | ---------------------------- |
| Frontend        | React, Vite, Tailwind CSS v4 |
| Contact form    | Formspree                    |
| Hosting         | Vercel                       |
| Version control | Git and GitHub               |

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Section.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Projects.jsx
│   ├── Skills.jsx
│   ├── Education.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/
│   └── portfolio.js      # all text, projects and links
├── App.jsx
├── main.jsx
└── index.css
public/
└── resume.pdf
```

## Getting Started

**Prerequisites:** Node.js 18 or later

```bash
# 1. Clone the repo
git clone https://github.com/SiddhantDwivedi1/Portfolio.git

# 2. Go into the folder
cd portfolio

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Available Scripts

| Command           | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the development server         |
| `npm run build`   | Creates a production build in `dist/` |
| `npm run preview` | Previews the production build locally |

## Customize It

1. Edit your name, intro, projects, skills and education in `src/data/portfolio.js`
2. Replace `public/resume.pdf` with your own resume
3. Change the theme colors in `src/index.css`
4. Add your own Formspree endpoint in `src/components/Contact.jsx`

## Deployment

The site is deployed on Vercel. Every push to the `main` branch triggers a new deployment automatically.

## Contact

- 📧 Email: sid14.gkp@gmail.com
- 💼 LinkedIn: [siddhantdwivedi25](https://linkedin.com/in/siddhantdwivedi25)
- 🐙 GitHub: [SiddhantDwivedi1](https://github.com/SiddhantDwivedi1)

---

⭐ If you like this project, feel free to star the repo.
