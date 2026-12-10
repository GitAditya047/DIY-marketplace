# Made by Makers - DIY Marketplace

A handcrafted marketplace for DIY products built with Next.js 14, TypeScript, Tailwind CSS, Prisma, and Stripe Connect.

## 🎨 Design Philosophy

This marketplace embraces a **maker-first aesthetic** — warm, authentic, slightly raw but polished. The design system avoids generic SaaS patterns in favor of:

- **Terracotta** as the sole warm accent (clay/fired earth connection)
- **Charcoal** instead of pure black for depth
- **Cream** paper-like backgrounds
- **Space Grotesk** (display) + **IBM Plex Sans** (body) typography
- Borders over shadows for separation
- Restrained motion (150ms fades only)

See [DESIGN_PLAN.md](./DESIGN_PLAN.md) for the complete design system.

## 🚀 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL + Prisma ORM |
| Auth | NextAuth.js (Credentials, Google, GitHub) |
| Payments | Stripe Connect (Express accounts) |
| State | Zustand + SWR |
| Animation | Framer Motion |
| Validation | Zod + React Hook Form |

## 📋 Features

### Buyer Experience
- Product search with faceted filters (category, price, sort)
- Autocomplete search with product/category/seller suggestions
- Product detail pages with variants, reviews, related products
- Cart with quantity controls, promo codes, wishlist
- Multi-step checkout (shipping → payment → review)
- Order history with tracking, timeline, reorder
- Messaging with sellers

### Seller Dashboard
- Overview with revenue, orders, conversion metrics
- Product management (CRUD, bulk actions, status badges)
- Order management (status workflow, shipping labels, timeline)
- Analytics (revenue charts, traffic sources, top products, geography)
- Buyer messaging with product context
- Stripe Connect onboarding

### Marketplace Core
- Multi-vendor with 10% platform fee
- Stripe Connect Express for seller payouts
- Secure payments with purchase protection
- Review system (verified purchases only)
- Real-time messaging

## 🛠️ Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL 15+
- Stripe account (for payments)

### Installation

```bash
# Clone and install
git clone <repo-url>
cd diy-marketplace
npm install

# Set up environment
cp .env.example .env
# Edit .env with your credentials

# Set up database
npm run db:push
npm run db:seed

# Start development
npm run dev
```

Visit `http://localhost:3000`

### Demo Accounts
After seeding:
- **Buyer**: `buyer@demo.com` / `demo1234`
- **Seller**: `seller@demo.com` / `demo1234`
- **Seller 2**: `marcus@demo.com` / `demo1234`

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_SECRET` | 32-char random string (`openssl rand -base64 32`) | Yes |
| `NEXTAUTH_URL` | Your app URL (e.g., `https://yourapp.vercel.app`) | Yes |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth | No |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | GitHub OAuth | No |
| `STRIPE_SECRET_KEY` | Stripe secret key (sk_test/sk_live) | Yes |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (pk_test/pk_live) | Yes |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret (whsec_) | Yes |
| `STRIPE_CONNECT_CLIENT_ID` | Stripe Connect OAuth client ID (ca_) | Yes |
| `SENDGRID_API_KEY` | SendGrid for emails | No |
| `SENDGRID_FROM_EMAIL` | Sender email address | No |

## 🗄️ Database Schema

Key models:
- **User** — buyers, sellers, admins with roles
- **SellerProfile** — shop info, Stripe Connect, analytics
- **Product** — listings with variants, images, materials, dimensions
- **Order** — multi-vendor orders with status workflow
- **Review** — verified purchase reviews
- **Conversation/Message** — buyer-seller messaging
- **Cart/Wishlist** — buyer persistence

Run `npm run db:studio` to explore with Prisma Studio.

## 💳 Stripe Connect Setup

1. Create a Stripe account
2. Enable **Connect** in Dashboard → Settings → Connect
3. Create an **Express** account type OAuth client
4. Add redirect URI: `https://yourapp.vercel.app/api/stripe/connect/callback`
5. Copy Client ID to `STRIPE_CONNECT_CLIENT_ID`
6. Add webhook endpoint: `https://yourapp.vercel.app/api/stripe/webhook`
   - Events: `account.updated`, `payment_intent.succeeded`, `checkout.session.completed`

## 🚀 Deployment (Vercel)

### Quick Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/diy-marketplace)

### Manual Steps

1. **Push to GitHub**
2. **Import in Vercel**
3. **Add Environment Variables** in Vercel Dashboard → Settings → Environment Variables
4. **Configure Database** (recommend: Vercel Postgres, Neon, or Supabase)
5. **Deploy**

### Post-Deploy
1. Run migrations: `npx prisma migrate deploy` (in Vercel CLI or CI)
2. Seed database: `npx tsx prisma/seed.ts` (once)
3. Test Stripe Connect flow
4. Configure custom domain

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/           # Sign in, sign up, auth routes
│   ├── (shop)/           # Public shop pages
│   │   ├── search/       # Product search with filters
│   │   ├── product/[slug]/ # Product detail
│   │   ├── cart/         # Shopping cart
│   │   └── checkout/     # Multi-step checkout
│   ├── (account)/        # Buyer account
│   │   ├── orders/       # Order history
│   │   └── messages/     # Buyer-seller messaging
│   ├── seller/
│   │   └── dashboard/    # Seller dashboard (overview, products, orders, analytics, messages)
│   └── api/              # API routes (search, auth, stripe, etc.)
├── components/
│   ├── layout/           # Header, Footer
│   ├── home/             # Homepage sections
│   ├── search/           # SearchAutocomplete
│   └── providers/        # AuthProvider
├── lib/
│   ├── auth.ts           # NextAuth config
│   ├── prisma.ts         # Prisma client
│   ├── stripe.ts         # Stripe helpers
│   └── utils.ts          # Shared utilities
└── styles/
    └── globals.css       # Tailwind + design tokens
```

## 🧪 Testing

```bash
# Type checking
npm run lint

# Database operations
npm run db:push      # Push schema changes
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed demo data
```

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push schema to DB |
| `npm run db:studio` | Open Prisma Studio |
| `npm run db:seed` | Seed demo data |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Follow the design system in `DESIGN_PLAN.md`
4. Write conventional commits
5. Open a PR

## 📄 License

MIT License - feel free to use for your own marketplace!

## 🙏 Acknowledgments

- Design inspired by maker communities worldwide
- Icons by [Lucide](https://lucide.dev)
- Fonts: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [IBM Plex](https://fonts.google.com/specimen/IBM+Plex)
- Built with [Next.js](https://nextjs.org), [Tailwind](https://tailwindcss.com), [Prisma](https://prisma.io), [Stripe](https://stripe.com)