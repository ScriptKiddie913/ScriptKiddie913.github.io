# Portfolio Deployment Guide

## Overview
Your Next.js portfolio includes a contact endpoint at `app/api/send-email/route.ts` that delivers inquiries via the Resend API without exposing secrets to the client.

## Security Features
- API key stored in environment variables (`RESEND_API_KEY`)
- Next.js Route Handler handles email validation and delivery
- Honeypot + client/server input validation with HTML escaping
- `.gitignore` excludes `.env.local`

## Deployment on Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login and configure environment variable:**
   ```bash
   vercel login
   vercel env add RESEND_API_KEY
   ```

3. **Deploy:**
   ```bash
   vercel --prod
   ```

## Local Development

```bash
npm install
npm run dev
```

## Notes
- Never commit `.env.local` to Git.
- Verify `RESEND_API_KEY` is configured in Vercel before testing `/api/send-email`.
