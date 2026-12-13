# Karuturi Sree Lakshmi Sowmya — Developer & Data Analytics Portfolio

A modern, dark-themed personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, designed for immediate deployment on **Vercel**.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + custom obsidian & glassmorphism design tokens
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Deployment:** Vercel

---

## Project Structure

```text
app/
  api/contact/route.ts    # Contact form validation & optional Resend email delivery
  icon.tsx                # Dynamically generated app icon
  opengraph-image.tsx     # Dynamic Open Graph social preview card
  layout.tsx              # Root layout, Google Fonts, SEO metadata, Navbar & Footer
  page.tsx                # Main portfolio page assembling all sections
  robots.ts               # Search engine robots configuration
  sitemap.ts              # Dynamic XML sitemap
components/
  layout/                 # Navbar & Footer
  providers/              # Framer Motion reduced-motion provider
  sections/               # Hero, About, Skills, Projects, Experience, Contact
  ui/                     # Reusable GlassCard, SectionHeading, SpotlightBackground
data/
  profile.ts              # Personal details, hero text, bio, stats, socials
  skills.ts               # Categorized technical & soft skills
  projects.ts             # Featured projects (editable showcase items)
  experience.ts           # Experience, education, certifications & achievements
lib/
  motion.ts               # Shared Framer Motion animation variants
  utils.ts                # Class merging, smooth scroll & Vercel URL resolution
public/
  images/                 # Project preview graphics & custom assets
  resume/                 # Downloadable resume PDF
styles/
  globals.css             # Tailwind v4 theme & custom utilities
```

---

## Installation & Development

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables (optional):**

   Copy `.env.example` to `.env.local` if you want to configure a custom site URL or enable live email delivery via Resend:

   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

---

## Build & Quality Commands

```bash
# Create an optimized production build
npm run build

# Start the production server locally
npm start

# Run ESLint checks
npm run lint
```

---

## Customizing Portfolio Content

All portfolio copy and structured data live in `data/` so you can update content without touching React components:

- **Personal Info, Bio, Stats & Social Links:** Edit `data/profile.ts` (including updating the placeholder GitHub URL to your exact repository profile).
- **Technical & Soft Skills:** Edit `data/skills.ts` to add, remove, or reorder skills and categories.
- **Experience, Education, Certifications & Achievements:** Edit `data/experience.ts`.

### Adding or Editing Projects

Open `data/projects.ts` and add a new object to `projectsData`:

```ts
{
  id: "my-new-project",
  title: "Customer Churn Prediction Pipeline",
  category: "AI & Data Science", // "Data Analytics" | "AI & Data Science" | "Web & BI"
  summary: "Short one-line summary for the card.",
  description: "Detailed overview of workflow and impact.",
  image: "/images/my-new-project.png",
  imageAlt: "Customer Churn Prediction preview",
  technologies: ["Python", "Pandas", "Scikit-Learn", "Power BI"],
  highlights: [
    "Key outcome or metric 1",
    "Key outcome or metric 2",
  ],
  liveUrl: "https://your-demo-link.vercel.app",
  githubUrl: "https://github.com/your-username/your-repo",
}
```

### Updating Profile Images & Resume

- **Project Thumbnails / Profile Images:** Place images inside `public/images/` and reference them with `/images/filename.png` (or `.svg` / `.webp`) in `data/projects.ts` or your components. Next.js `<Image>` handles optimization automatically.
- **Resume PDF:** Replace `public/resume/Sowmya_Karuturi_Resume.pdf` with your updated PDF file (keep the same filename, or update `resumeUrl` in `data/profile.ts`).

---

## Contact Form Email Setup (Optional)

The `/api/contact` route validates all fields server-side and works out of the box in acknowledgment mode. To deliver submissions directly to your inbox via [Resend](https://resend.com):

1. Create an API key on Resend.
2. Add the following environment variables in `.env.local` (for local dev) and in **Vercel Project Settings -> Environment Variables**:
   - `RESEND_API_KEY` — Your Resend secret API key
   - `CONTACT_TO_EMAIL` — Destination inbox (defaults to `kslsowmya7123@gmail.com`)
   - `CONTACT_FROM_EMAIL` — Verified sender address (e.g. `onboarding@resend.dev` for testing or your verified domain)

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the default **Next.js** framework preset (`npm run build`).
4. (Optional) Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL` under **Environment Variables**.
5. Click **Deploy** — Vercel will build and publish the site automatically with zero custom server configuration.
