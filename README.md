# pratham.cloud

Personal portfolio website for Pratham Gajjar — System Architect & IAM Specialist.

Built with Next.js, TypeScript, TailwindCSS, and shadcn/ui. Dark-first, performance-first, zero bloat.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Fonts:** Geist Sans + JetBrains Mono
- **Deployment:** Docker + Cloudflare Tunnel

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
npm start
```

## Docker Deployment

### Build & Run

```bash
docker build -t pratham-cloud .
docker run -p 3000:3000 pratham-cloud
```

### Docker Compose

```bash
docker compose up -d
```

## Deploy with Cloudflare Tunnel

1. Build and run the Docker container on your home server
2. Install `cloudflared` on the server
3. Create a tunnel:

```bash
cloudflared tunnel create pratham-cloud
cloudflared tunnel route dns pratham-cloud pratham.cloud
```

4. Configure `~/.cloudflared/config.yml`:

```yaml
tunnel: pratham-cloud
credentials-file: /root/.cloudflared/<tunnel-id>.json

ingress:
  - hostname: pratham.cloud
    service: http://localhost:3000
  - service: http_status:404
```

5. Run the tunnel:

```bash
cloudflared tunnel run pratham-cloud
```

## Project Structure

```
src/
├── app/              # Pages (App Router)
│   ├── about/
│   ├── experience/
│   ├── projects/
│   ├── contact/
│   ├── layout.tsx    # Root layout with SEO
│   ├── page.tsx      # Home page
│   ├── sitemap.ts
│   └── robots.ts
├── components/       # Reusable components
│   ├── ui/           # shadcn/ui components
│   ├── header.tsx
│   ├── footer.tsx
│   └── ...
├── content/          # Structured data
│   ├── experience.ts
│   ├── projects.ts
│   └── site.ts
├── hooks/
└── lib/
    └── utils.ts
```

## Features

- Dark-first design with architectural aesthetic
- Systems View toggle — shows grid overlays and IAM tooltips
- Easter egg — type "iam" for a surprise
- JSON-LD structured data (Person schema)
- Sitemap + robots.txt
- Security headers (CSP-ready)
- Animated grid background (respects `prefers-reduced-motion`)
- Fully responsive
- Lighthouse 95+ target

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

## License

Private.
