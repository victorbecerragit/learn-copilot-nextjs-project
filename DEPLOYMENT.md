# Deployment Guide

This guide covers how to deploy the Pomodoro Timer application to various platforms.

## Baseline Verification

Before deploying from any platform, verify the app locally:

```bash
npm run lint
npm run typecheck
npm run test:ci
npm run build
```

## GitHub Pages Deployment

This repository is configured to deploy to GitHub Pages at `copilot-nextjs-timer.victorbecerragit.dev`.

Requirements:

- The repository Pages source must be set to `GitHub Actions`.
- The DNS record for `copilot-nextjs-timer.victorbecerragit.dev` must continue pointing to GitHub Pages.
- The custom domain is committed via `public/CNAME`, so the static export includes it automatically.

The deployment flow is:

1. Push to `main`
2. GitHub Actions runs lint, typecheck, tests, and build
3. If verification passes, the workflow uploads `out/`
4. GitHub Pages publishes the artifact to the custom domain

## Quick Deploy to Vercel (Recommended)

The easiest way to deploy this Next.js app is using the [Vercel Platform](https://vercel.com).

### Deploy from GitHub

1. **Push to GitHub** (if not already done)
   ```bash
   git push origin main
   ```

2. **Go to Vercel** and sign up with GitHub

3. **Import the repository**
   - Click "Add New..." → "Project"
   - Select the repository
   - Vercel will auto-detect Next.js settings

4. **Deploy**
   - Click "Deploy"
   - Your app will be live in ~5 minutes!

### Deploy with Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from project directory
cd /path/to/pomodoro-app
vercel

# For production
vercel --prod
```

## Environment Variables

Create a `.env.local` file if you need environment variables (currently not required):

```bash
# Copy the example (if it exists)
cp .env.example .env.local
```

## Other Deployment Options

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

### Railway

1. Connect your GitHub repository to Railway
2. Railway auto-detects Next.js
3. Configure build settings if needed
4. Deploy with a click

### Docker

Create a `Dockerfile`:

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t pomodoro-timer .
docker run -p 3000:3000 pomodoro-timer
```

### AWS Amplify

1. Connect GitHub repository
2. Select branch to deploy
3. Review build settings (Next.js auto-detected)
4. Deploy

### Google Cloud Run

```bash
# Build
gcloud builds submit --tag gcr.io/[PROJECT-ID]/pomodoro-timer

# Deploy
gcloud run deploy \
  --image gcr.io/[PROJECT-ID]/pomodoro-timer \
  --platform managed \
  --region us-central1
```

### DigitalOcean

1. Create a new app
2. Connect GitHub repository
3. Choose "Node.js" runtime
4. Deploy

## Build and Test Before Deployment

Always test before deploying:

```bash
# Build for production
npm run build

# Verify build succeeded
ls -la .next

# Run tests
npm test

# Run production server locally
npm start
```

## Performance Optimization

The app includes several optimizations:

- **React.memo** - Component memoization
- **useCallback** - Function memoization
- **Code splitting** - Automatic by Next.js
- **Image optimization** - Next.js Image component ready
- **CSS minification** - Tailwind CSS production builds

## Monitoring

### Vercel Analytics

Enable on Vercel dashboard:
- Real User Monitoring (RUM)
- Core Web Vitals
- Performance metrics

### Sentry (Error Tracking)

```bash
npm install --save-dev @sentry/nextjs
```

Configure in `next.config.ts`:

```typescript
import { withSentryConfig } from "@sentry/nextjs";

const config = {
  // your config
};

export default withSentryConfig(config, {
  org: "your-org",
  project: "pomodoro-timer",
});
```

## Troubleshooting Deployments

### Build Fails

1. Check Node.js version matches `>=20.9.0`
2. Verify all dependencies installed: `npm install`
3. Check build locally: `npm run build`
4. Review build logs in deployment platform

### Performance Issues

1. Enable caching headers
2. Use Content Delivery Network (CDN)
3. Optimize images for production
4. Monitor Core Web Vitals

### Environment Variables Not Working

1. Verify variables set in platform dashboard
2. Prefix client-side vars with `NEXT_PUBLIC_`
3. Restart deployment after adding variables

## CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
      - run: npm run build
      - name: Deploy to Vercel
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
        run: vercel --prod --token $VERCEL_TOKEN
```

## Database Integration (Future)

When adding a database:

1. **MongoDB**
   ```bash
   npm install mongoose
   ```

2. **Prisma**
   ```bash
   npm install @prisma/client
   npx prisma init
   ```

3. **Supabase**
   ```bash
   npm install @supabase/supabase-js
   ```

Add connection strings to environment variables.

## Monitoring and Logging

### Implement Observability

```typescript
// components/analytics.ts
export const trackEvent = (name: string, data?: any) => {
  if (typeof window !== 'undefined') {
    console.log(`Event: ${name}`, data);
    // Send to analytics service
  }
};
```

## Rolling Back Deployments

### Vercel
- Go to deployment history
- Click the deployment to revert
- Select "Promote to Production"

### Other Platforms
- Refer to platform-specific rollback procedures

## Maintenance

### Regular Tasks

- Update dependencies monthly: `npm update`
- Check for vulnerabilities: `npm audit`
- Review error logs weekly
- Monitor performance metrics

### Security Updates

```bash
# Check for vulnerabilities
npm audit

# Fix automatically
npm audit fix

# Fix with major version changes
npm audit fix --force
```

## Support & Troubleshooting

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Issues](https://github.com/yourusername/learn-nextjs-pomodoro/issues)

---

Happy deploying! 🚀
