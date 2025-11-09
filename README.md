# CVForge

CVForge is a modern, full‑stack résumé builder that helps you craft professional CVs with ease. Built with Next.js 14, Tailwind CSS, Prisma and NextAuth, the application provides a Google‑inspired interface, rich templates and seamless export to PDF.

## ✨ Features

- **Authentication** – Sign in using Google OAuth or classic email/password. Authenticated users gain access to the dashboard and CV builder while anonymous visitors can still draft résumés that persist via cookies.
- **Template System** – Choose from 10 pre‑seeded templates (5 free, 5 premium) defined in the Prisma schema. Templates include thumbnails and theme definitions for colours and fonts.
- **Live Editor** – An intuitive form collects personal, experience, education and skills information on the left while rendering a live preview on the right. Pick a template to instantly see how your résumé will look.
- **LinkedIn Import** – Optionally import your profile via LinkedIn’s API to prefill the editor (requires configuring LinkedIn OAuth).
- **Export to PDF** – Generate a beautiful PDF version of your CV directly from the browser using `@react-pdf/renderer` or the html2canvas/jsPDF fallback.
- **Autosave** – Edits are persisted every 800 ms via a debounced autosave endpoint. Anonymous drafts are stored in cookies for 30 days and merged into your account upon sign in.
- **Theming** – Light and dark themes powered by `next-themes`. A theme toggle appears in the navbar.
- **API & Database** – RESTful API routes implemented with the Next.js App Router connect to a Postgres database via Prisma. An infinite‑scroll endpoint returns templates with cursor based pagination.
- **DevOps Ready** – Dockerfile and docker‑compose scripts run everything locally with a Postgres container. The app is deployable to Railway with a single click.

## 🛠️ Project Structure

```text
cvforge/
├── app/
│   ├── api/
│   │   ├── templates/route.ts         # GET endpoint returning paginated templates
│   │   ├── draft/save/route.ts        # POST endpoint for autosaving drafts
│   │   └── linkedin/route.ts          # Stub for LinkedIn import
│   ├── build/page.tsx                # CV builder page (protected)
│   ├── dashboard/page.tsx            # User dashboard (protected)
│   ├── login/page.tsx                # Login form
│   ├── register/page.tsx             # Registration form
│   ├── layout.tsx                    # Root layout with ThemeProvider
│   └── page.tsx                      # Landing page
├── components/
│   ├── EditorForm.tsx               # The résumé form
│   ├── NavBar.tsx                   # Top navigation bar
│   └── TemplateCard.tsx             # Template gallery card
├── lib/
│   ├── auth.ts                      # Helper for next-auth session
│   └── prisma.ts                    # Prisma client singleton
├── prisma/
│   ├── schema.prisma                # Database schema
│   └── seed.ts                      # Seeds initial templates
├── public/
│   └── favicon.ico                  # App icon
├── docker-compose.yml               # Development Docker setup
├── Dockerfile                        # Production Dockerfile
├── railway.toml                      # Railway deployment configuration
├── tailwind.config.js               # TailwindCSS configuration
├── postcss.config.js                # PostCSS configuration
├── next.config.mjs                  # Next.js configuration
├── package.json                     # Project metadata and scripts
├── tsconfig.json                    # TypeScript configuration
├── .env.example                     # Environment variables template
└── README.md                        # This file
```

## 🚀 Getting Started

1. **Clone the repo and install dependencies**

   ```bash
   git clone https://github.com/your-user/cvforge.git
   cd cvforge
   # Install dependencies using pnpm
   pnpm install
   ```

2. **Create and configure your environment**

   Copy `.env.example` to `.env.local` and fill in the required variables such as `DATABASE_URL`, `NEXTAUTH_SECRET` and Google OAuth credentials. During local development the database will be provisioned automatically by docker‑compose.

3. **Run the application locally**

   ```bash
   # Spin up Postgres and run the app
   pnpm dev
   ```

   The `dev` script orchestrates a Postgres container, runs Prisma migrations/seeding and starts the Next.js development server on `http://localhost:3000`.

4. **Build for production**

   ```bash
   pnpm build && pnpm start
   ```

## 🐳 Docker

To run everything in containers without installing Node or Postgres locally:

```bash
docker compose up --build
```

This command uses the `docker-compose.yml` file to create a Postgres service and the app service. When the containers are first brought up the Prisma migrations and seeds will run automatically.

## ☁️ Deploy to Railway

Click the button below to deploy CVForge to Railway. It provisions a Postgres database and application service automatically. After deployment configure your environment variables in the Railway dashboard.

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new/template?templateId=TODO_REPLACE_WITH_RAILWAY_TEMPLATE_ID)

---

## 📄 License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.