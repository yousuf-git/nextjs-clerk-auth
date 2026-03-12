# Quick Setup Guide

## Prerequisites
- Node.js 18+
- npm
- A Clerk account ([clerk.com](https://clerk.com))
- A Google Cloud Console project (for OAuth)

## 1. Clone & Install

```bash
git clone https://github.com/yousuf-git/nextjs-clerk-auth.git
cd clerk-auth-nextjs
npm install
```

## 2. Clerk Dashboard Configuration

### Create Clerk Application
1. Go to [dashboard.clerk.com](https://dashboard.clerk.com) and create a new application
2. Copy the **Publishable Key** and **Secret Key**

### Enable Google OAuth
1. In Clerk Dashboard, go to **User & Authentication > Social Connections**
2. Enable **Google**
3. (Optional) Add your own Google OAuth credentials from [Google Cloud Console](https://console.cloud.google.com/apis/credentials)

### Configure Custom Session Token (Required for RBAC)
1. In Clerk Dashboard, go to **Sessions > Customize session token**
2. Add the following JSON to the custom claims:

```json
{
  "metadata": "{{user.public_metadata}}",
  "role": "{{user.public_metadata.role}}"
}
```

3. Click **Save**

### Set Up Webhooks (Optional)
1. Go to **Webhooks** in Clerk Dashboard
2. Add endpoint: `https://your-domain.com/api/webhooks/clerk`
3. Select events: `user.created`, `user.updated`, `user.deleted`, `session.created`, `session.ended`
4. Copy the **Signing Secret**

## 3. Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Clerk credentials:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx
CLERK_WEBHOOK_SECRET=whsec_xxxxx  # Optional, for webhooks

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/
```

## 4. Set Up First Admin User

After creating your first user account:

1. Go to Clerk Dashboard > **Users**
2. Click on your user
3. Scroll to **Public Metadata**
4. Add: `{ "role": "admin" }`
5. Click **Save**

The user will now be redirected to the admin dashboard on next sign-in.

## 5. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 6. Test the Flow

1. **Sign up** with Google or email/password at `/sign-in`
2. New users get the `user` role by default -> redirected to `/dashboard`
3. Users with `admin` role -> redirected to `/admin/dashboard`
4. Admin can change user roles from `/admin/users/[userId]`

## Troubleshooting

### "Role is always 'user'"
Make sure you configured the custom session token in Step 2. The role is read from `user.public_metadata.role` in the JWT.

### Google OAuth not working
Ensure Google is enabled in Clerk Dashboard under Social Connections. For production, add your own Google OAuth credentials.

### Middleware redirects not working
Clear your browser cookies and sign in again. Session claims are cached and only update on new sessions.

### Organizations page shows "Not Available"
Enable Organizations in Clerk Dashboard under **Organization Settings**.
