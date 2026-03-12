# Clerk Auth + Next.js - Role-Based Authentication Demo

A comprehensive Next.js application demonstrating Clerk authentication with Google OAuth, role-based access control (RBAC), custom JWT session tokens, and a full admin dashboard.

## Features

### Authentication
- **Google OAuth** - One-click sign in with Google
- **Email/Password** - Traditional email-based authentication
- **Email verification codes** - OTP-based sign in
- **Custom auth pages** - Fully styled with shadcn/ui, no Clerk branding

### Role-Based Access Control
- **Two roles:** `admin` and `user`
- **Middleware-based routing** - Automatic redirect based on role after sign-in
- **Route protection** - Admin routes blocked for regular users
- **Custom JWT claims** - Role embedded in session token for fast access

### User Dashboard (`/dashboard`)
- Profile overview with role display
- Session claims viewer (custom JWT payload)
- Profile management (name, avatar, email)
- Security settings (password, 2FA, active sessions)

### Admin Dashboard (`/admin`)
- **Dashboard** - Stats overview (total users, admins, active sessions)
- **Users** - Searchable user list with role management
- **User Detail** - Complete user info, metadata viewer, role editor
- **Organizations** - Organization management (if enabled)
- **Invitations** - Send and track email invitations
- **Sessions** - Monitor active user sessions
- **Allowlist** - Manage email/domain allowlist
- **Settings** - Instance info, JWT claims, webhook config, environment

### API Routes
- `POST /api/user/role` - Update user role (admin only)
- `GET /api/users` - List users (admin only)
- `POST /api/invitations` - Send invitation (admin only)
- `POST /api/allowlist` - Add to allowlist (admin only)
- `POST /api/webhooks/clerk` - Clerk webhook handler

## Tech Stack

- **Next.js 16** (App Router)
- **Clerk** (`@clerk/nextjs` v7 + `@clerk/elements`)
- **TypeScript**
- **Tailwind CSS 4**
- **shadcn/ui** (components)
- **Lucide React** (icons)

## Project Structure

```
src/
├── app/
│   ├── (auth)/                    # Auth pages (sign-in, sign-up)
│   │   ├── layout.tsx
│   │   ├── sign-in/[[...sign-in]]/page.tsx
│   │   └── sign-up/[[...sign-up]]/page.tsx
│   ├── (dashboard)/               # User dashboard
│   │   ├── layout.tsx
│   │   └── dashboard/
│   │       ├── page.tsx           # Main dashboard
│   │       ├── profile/page.tsx   # Profile management
│   │       └── security/page.tsx  # Security settings
│   ├── (admin)/                   # Admin panel
│   │   ├── layout.tsx
│   │   └── admin/
│   │       ├── dashboard/page.tsx
│   │       ├── users/page.tsx
│   │       ├── users/[id]/page.tsx
│   │       ├── organizations/page.tsx
│   │       ├── invitations/page.tsx
│   │       ├── sessions/page.tsx
│   │       ├── allowlist/page.tsx
│   │       └── settings/page.tsx
│   ├── api/
│   │   ├── user/role/route.ts
│   │   ├── users/route.ts
│   │   ├── invitations/route.ts
│   │   ├── allowlist/route.ts
│   │   └── webhooks/clerk/route.ts
│   ├── layout.tsx                 # Root layout with ClerkProvider
│   └── page.tsx                   # Landing page
├── components/
│   ├── ui/                        # shadcn/ui components
│   ├── theme-provider.tsx
│   ├── theme-toggle.tsx
│   └── user-nav.tsx
├── lib/
│   ├── roles.ts                   # Role helper utilities
│   └── utils.ts                   # cn() utility
├── middleware.ts                   # Clerk middleware + RBAC
└── types/
    └── globals.d.ts               # Custom JWT claim types
```

## Getting Started

See [SETUP.md](./SETUP.md) for detailed setup instructions.

Quick start:

```bash
npm install
cp .env.example .env.local
# Edit .env.local with your Clerk keys
npm run dev
```

## Custom Session Token

This project uses a custom JWT template to embed user roles in the session token. Configure in Clerk Dashboard > Sessions:

```json
{
  "metadata": "{{user.public_metadata}}",
  "role": "{{user.public_metadata.role}}"
}
```

This allows the middleware to read the role directly from the JWT without an extra API call.

## License

MIT
