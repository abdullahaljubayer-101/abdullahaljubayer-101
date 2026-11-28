# 👨‍💻 abdullahaljubayer.com

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Hosted_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

The source code of my personal portfolio website. 🚀 I'm **Abdullah Al Jubayer**, a full-stack software engineer from Dhaka, Bangladesh.

🌐 **Live:** [abdullahaljubayer.com](https://abdullahaljubayer.com)

---

## ✨ What's on the site

- 👋 **Intro** with my photo and availability
- 💼 **Experience**: the stores and teams I've worked with, with links to the live sites
- 🛠️ **Projects**: RxSync, Life Pulse, Campus Crave, CompileX, NeoShell and 404 Funhouse
- 🧰 **Skills**, 🎓 **Education**, 🏆 **Achievements** and **References**
- ✉️ **Contact** with one-click email copy and my local time in Dhaka
- 🔍 SEO basics: metadata, a generated social preview image, `sitemap.xml`, `robots.txt` and JSON-LD
- 📱 Responsive, light and minimal

## 🛠️ Tech stack

| Area | Tools |
| ---- | ----- |
| Framework | Next.js 16 (App Router, Cache Components) |
| Language | TypeScript |
| Styling | Tailwind CSS 4, Geist font |
| Icons | Lucide |
| Hosting | Vercel |

## 🚀 Run it locally

```bash
git clone https://github.com/abdullahaljubayer-101/abdullahaljubayer.com.git
cd abdullahaljubayer.com
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | What it does |
| ------- | ------------ |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npm run lint` | Lint the code |

## 📁 Project structure

```text
src/
├── app/          # layout, page, 404, icons, OG image, sitemap, robots
├── components/   # header, hero, page sections, footer
└── data/
    └── profile.ts   # all the site content in one place
public/
└── images/       # my photo
```

All the text on the site comes from `src/data/profile.ts`, so updating my experience or projects never means touching the components.

---

Made by **Abdullah Al Jubayer** · [GitHub](https://github.com/abdullahaljubayer-101) · [Portfolio](https://abdullahaljubayer.com)
