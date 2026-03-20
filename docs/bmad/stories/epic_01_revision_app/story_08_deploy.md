# Story 08: Polish, SEO & Vercel Deployment

## References
- **PRD Requirement:** NFR-001 (Performance), NFR-003 (Accessibility), NFR-004 (SEO)
- **Architecture Component:** Infrastructure

## Description
As a developer, I want to optimize the app for performance, add SEO metadata, and deploy to Vercel so that students can access it via a public URL.

## Acceptance Criteria
- [ ] All pages statically generated (SSG) at build time
- [ ] Lighthouse performance score > 90
- [ ] Lighthouse accessibility score > 90
- [ ] Open Graph meta tags on all pages (title, description, image)
- [ ] Favicon and app icon configured
- [ ] 404 page styled consistently
- [ ] Deployed to Vercel with custom or default domain
- [ ] Build succeeds with zero warnings

## Technical Notes
- Use Next.js metadata API for SEO
- Generate OG image or use a static one
- Ensure all images optimized (next/image)
- Run `next build` locally before deploy to catch issues

## Tasks
- [ ] Add metadata to all page layouts
- [ ] Create OG image
- [ ] Add favicon
- [ ] Create custom 404 page
- [ ] Run Lighthouse audit and fix issues
- [ ] Deploy to Vercel
- [ ] Test public URL on mobile

## Testing
- All pages load correctly on production URL
- Link sharing shows correct preview card
- Mobile experience smooth and responsive
