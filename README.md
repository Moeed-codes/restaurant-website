# Lumina Restaurant Website

A full-stack restaurant web application built with **Next.js 16** (frontend) and **Express.js + MongoDB** (backend). Features an AI-powered dining assistant, online reservations, interactive menu with cart, admin dashboard, and more.

---

## 🎯 Real-World Problems Solved

| Problem | Solution |
|---------|----------|
| **Phone-only reservations** | 24/7 online booking with multi-step form, instant confirmation, and admin management |
| **Static PDF menus** | Interactive digital menu with search, dietary filters (vegan, gluten-free, vegetarian), spice levels, allergen info, and shopping cart |
| **Staff overwhelmed by repetitive questions** | AI chatbot handles hours, menu recommendations, dietary needs, reservations, parking, events, and FAQs |
| **No customer data insights** | Admin dashboard with reservations analytics, revenue tracking, customer stats, and menu management |
| **Disconnected online presence** | Unified platform: website + blog + gallery + contact + reservations in one codebase |

---

## ✨ Features

### Customer-Facing
- **Hero Landing Page** — Animated hero, specials, chef spotlight, story, testimonials, events, gallery preview, FAQ
- **Smart Menu** — 50+ dishes across 12 categories, real-time search, dietary/allergen/spice filters, item detail modal, add-to-cart drawer
- **Online Reservations** — 3-step guided flow (date/time → occasion/requests → contact info), validation, email confirmation simulation
- **AI Dining Assistant** — Floating chatbot with intent recognition (30+ intents), contextual recommendations, upselling, FAQ fallback
- **Contact Form** — Validated submission stored in MongoDB, admin-viewable
- **Blog & Gallery** — CMS-ready blog with categories/tags, filterable image gallery
- **Dark/Light Mode** — System-aware with manual toggle, persisted in localStorage

### Admin Panel
- **Dashboard** — Stats cards (reservations, customers, revenue, rating), weekly chart, recent reservations table
- **Sidebar Navigation** — Dashboard, Reservations, Menu, Orders, Customers, Blog, Gallery, Reviews, Promotions, Settings
- **Responsive** — Collapsible mobile drawer, desktop fixed sidebar

### Backend API (REST)
| Endpoint | Auth | Description |
|----------|------|-------------|
| `POST /api/auth/login` | Public | JWT login, returns token + user |
| `GET /api/menu` | Public | List menu items, optional `?category=` filter |
| `GET /api/menu/:id` | Public | Single item |
| `POST /api/menu` | Admin | Create item |
| `PUT /api/menu/:id` | Admin | Update item |
| `DELETE /api/menu/:id` | Admin | Delete item |
| `POST /api/reservations` | Public | Create reservation |
| `GET /api/reservations` | Admin | List all (newest first) |
| `PATCH /api/reservations/:id/status` | Admin | Update status (pending/confirmed/cancelled) |
| `POST /api/contact` | Public | Submit contact message |
| `GET /api/contact` | Admin | List all messages |
| `GET /api/health` | Public | Health check |

---

## 🏗 Architecture

```
restaurant-website/
├── frontend/                    # Next.js 16 (App Router)
│   ├── src/
│   │   ├── app/                 # Pages: /, /menu, /reservation, /contact, /admin, /blog, /gallery, /about
│   │   ├── components/
│   │   │   ├── home/            # Hero, Specials, Chef, Story, Testimonials, Events, Gallery, FAQ
│   │   │   ├── chatbot/         # Chatbot.tsx + chatbotEngine.ts (AI logic)
│   │   │   ├── layout/          # Header, Footer, ThemeProvider
│   │   │   └── ui/              # Button, Input, Card, Badge, Modal
│   │   └── lib/
│   │       ├── constants.ts     # All static data: menu, events, team, FAQs, site config
│   │       ├── utils.ts         # cn(), formatPrice(), etc.
│   │       └── animations.ts    # Framer Motion variants
│   └── public/                  # Static assets
│
└── backend/                     # Express.js + TypeScript
    └── src/
        ├── index.ts             # App entry, middleware, routes, health check
        ├── config/db.ts         # Mongoose connection
        ├── middleware/auth.ts   # protect (JWT), adminOnly (role check)
        ├── models/
        │   ├── User.ts          # name, email, password (bcrypt), role
        │   ├── MenuItem.ts      # name, description, ingredients, price, category, calories, spiceLevel, allergens, dietaryTags, image, isAvailable, isSpecial
        │   ├── Reservation.ts   # name, phone, email, guests, date, time, occasion, specialRequests, status
        │   └── ContactMessage.ts# name, email, subject, message
        └── routes/
            ├── auth.ts          # POST /login
            ├── menu.ts          # CRUD for menu
            ├── reservation.ts   # CRUD + status update
            └── contact.ts       # Submit + list
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend Framework** | Next.js 16 (App Router, React 19) |
| **Styling** | Tailwind CSS v4, CSS Variables for theming |
| **Animations** | Framer Motion 12 |
| **Icons** | Lucide React |
| **Utilities** | clsx, tailwind-merge |
| **Backend Runtime** | Node.js + Express 5 |
| **Database** | MongoDB + Mongoose 9 |
| **Auth** | JWT (jsonwebtoken), bcryptjs |
| **Validation** | Zod 4 |
| **Security** | Helmet, CORS, express-rate-limit |
| **Dev Tools** | TypeScript 5/6, ESLint 9, tsx (hot reload) |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- MongoDB (local or Atlas)
- pnpm (recommended) or npm

### Backend
```bash
cd backend
cp .env.example .env    # Configure MONGODB_URI, JWT_SECRET, FRONTEND_URL, PORT
pnpm install
pnpm dev                # Runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
pnpm install
pnpm dev                # Runs on http://localhost:3000
```

### Environment Variables

**backend/.env**
```env
MONGODB_URI=mongodb://localhost:27017/lumina
JWT_SECRET=your-super-secret-key-min-32-chars
FRONTEND_URL=http://localhost:3000
PORT=5000
```

**frontend/.env.local** (optional)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## 📱 Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, specials, chef, story, testimonials, events, gallery, FAQ |
| `/menu` | Interactive menu with search, filters, cart |
| `/reservation` | 3-step booking flow |
| `/contact` | Contact form + info |
| `/about` | Restaurant story, team, values |
| `/gallery` | Filterable image gallery |
| `/blog` | Blog listing |
| `/blog/[slug]` | Individual blog post |
| `/admin` | Admin dashboard (protected) |

---

## 🤖 AI Chatbot Details

The chatbot (`frontend/src/components/chatbot/chatbotEngine.ts`) uses **rule-based intent matching** with 30+ intents:

- **Greeting/Farewell** — Contextual welcomes
- **Menu Queries** — Category-specific recommendations, specials, pricing
- **Dietary Needs** — Filters menu by vegetarian/vegan/gluten-free/halal tags
- **Spice Preferences** — Returns dishes with spiceLevel ≥ 2
- **Reservations** — Guides to booking flow, collects party size
- **Hours/Location/Parking/Contact** — From `restaurantInfo` constants
- **Delivery/Takeout** — Partner info + phone
- **Events/Catering** — Birthday, anniversary, private dining packages
- **Cancellation Policy** — 24-hour notice, fees
- **FAQ Fallback** — Matches against `faqs` array
- **Upselling** — Contextual add-ons (wine with steak, dessert with pizza)

---

## 🔐 Admin Access

1. Create a user in MongoDB with `role: "admin"`:
   ```js
   db.users.insertOne({
     name: "Admin",
     email: "admin@lumina.com",
     password: "$2a$12$...",  // bcrypt hash
     role: "admin"
   })
   ```
2. Login at `/api/auth/login` → receive JWT
3. Include `Authorization: Bearer <token>` header for admin routes

---

## 📦 Production Build

```bash
# Backend
cd backend && pnpm build && pnpm start

# Frontend
cd frontend && pnpm build && pnpm start
```

**Docker** (optional): Add `Dockerfile` in each folder, use `docker-compose.yml` for orchestration.

---

## 🎨 Design System

- **Colors**: Navy dark mode, electric blue primary, purple accent, gold highlights
- **Typography**: Georgia (display) + system UI (body)
- **Spacing**: 4px base unit, consistent scale
- **Border Radius**: 8px (sm), 12px (md), 16px (lg), 9999px (full)
- **Shadows**: Layered elevation system
- **Glassmorphism**: `backdrop-blur` + semi-transparent backgrounds

---

## 📄 License

Built by **Antigravity Software** — Building Intelligent Websites Powered by AI.

---

## 🤝 Contributing

1. Fork the repo
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📞 Support

- **Email**: hello@lumina-restaurant.com
- **Phone**: +1 (212) 555-0189
- **Issues**: GitHub Issues tab
