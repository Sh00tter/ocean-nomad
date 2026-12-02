# Deploying Ocean Nomad

The code is prepared for a Node host. No hosting service, custom domain or DNS record has been created in this workspace.

## Recommended path: a Render Node web service with a persistent disk

For a beginner, this is a straightforward match for the existing Astro Node adapter and JSONL requirement: one Git repository, a build command, a start command and a mounted data directory. Use a **web service**, even though public pages are prerendered. A static site cannot run the API. Render’s normal filesystem is ephemeral; preserving enquiry files across deploys requires a paid service with a persistent disk. Check the current plan/disk charges in your account before creating resources. [Render Astro deployment](https://render.com/docs/deploy-astro), [persistent disk requirements](https://render.com/docs/disks).

1. Complete [the content checklist](content-needed.md). In particular, supply the actual photos, offer, official contact details and privacy/booking terms.
2. Create a private GitHub, GitLab or Bitbucket repository and push this project. The local Git repository already contains phase commits. Keep `.env`, `data/`, `output/` and `node_modules/` out of the remote repository.
3. In Render, create a new Node **Web Service** and connect that repository. Alternatively, review and import the included `render.yaml` Blueprint. It declares a paid service and a 1 GB disk; importing it provisions billable resources. [Blueprint reference](https://render.com/docs/blueprint-spec).
4. Set the build command to `npm ci --include=dev && npm run check && npm run build` and the start command to `npm start`. The blueprint pins Node `24.22.1`, the current Node 24 version listed by Render when this guide was prepared; local checks used Node `24.13.0`. Set `HOST=0.0.0.0`; Render supplies `PORT`. [Render Node version settings](https://render.com/docs/node-version).
5. Mount a persistent disk at `/var/data` and set `DATA_DIRECTORY=/var/data/ocean-nomad`. Files outside that mounted directory do not survive a deployment. Run one instance and one Node process.
6. Set `PUBLIC_SITE_URL` to the exact HTTPS origin you will visit. For the initial launch this can be the service’s assigned `https://…onrender.com` URL; after Render assigns it, update the value if needed and rebuild. Public values affect built HTML, sitemap, links and canonical tags, so changing them requires a new build.
7. Add `PUBLIC_WHATSAPP_NUMBER` (country code and digits), `PUBLIC_CONTACT_EMAIL`, and optionally an HTTPS `PUBLIC_DIRECT_BOOKING_URL`.
8. To send email, configure `RESEND_API_KEY`, `BOOKING_NOTIFICATION_EMAIL`, and `BOOKING_FROM_EMAIL`. The from address must be a plain address on a domain verified with Resend. Without the API key, requests are saved and no email is sent. [Resend domain setup](https://resend.com/docs/dashboard/domains/introduction).
9. To enable anti-spam, register the deployed hostname with Cloudflare Turnstile and set **both** `PUBLIC_TURNSTILE_SITE_KEY` and `CLOUDFLARE_TURNSTILE_SECRET_KEY`. Leave both unset to disable it. A partial setup intentionally makes the forms unavailable. Reload the page after deployment. [Turnstile server verification](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/).
10. Use `TRUST_PROXY=true` only while all traffic reaches the process through a trusted proxy that overwrites forwarded client IP headers. Otherwise leave it false. The provided blueprint assumes Render’s managed proxy.
11. Deploy. Check `/api/health`, both languages, an unknown URL (404), a language redirect, and a booking inquiry using an address you control. Verify the saved JSONL record, operator email and guest acknowledgement. The message must explicitly say the reservation is unconfirmed.
12. Restart/redeploy once and verify the enquiry still exists on the mounted disk. Set up private backups, health/disk monitoring and an operator routine for failed email or privacy/unsubscribe requests.

## Add your custom domain

1. Open the service’s Settings → Custom Domains and enter the domain you own.
2. Follow the exact DNS records Render displays at your registrar. Do not guess an IP address or change unrelated mail records.
3. Verify the domain in Render and wait for its managed TLS certificate. Render’s current documentation describes domain verification and automatic certificates. [Custom domain instructions](https://render.com/docs/custom-domains).
4. Set `PUBLIC_SITE_URL` to the chosen final HTTPS origin, rebuild, and register the same hostname in Turnstile if enabled. Choose one canonical hostname; configure the other hostname to redirect at the host.
5. Check canonical/hreflang URLs, `/sitemap.xml`, `/robots.txt` and form Origin acceptance on the real domain. Submit the sitemap in the owner’s Google Search Console account after the content is approved.

## Other Node hosts

Railway, a VPS or another persistent Node host can run `npm ci --include=dev`, `npm run build`, then `npm start`. The essential requirements are supported Node, an HTTPS reverse proxy, a persistent mounted `DATA_DIRECTORY`, correct domain/environment settings and one process. Vercel/Netlify need a matching adapter and a different durable-storage design; this JSONL implementation should not be placed on an ephemeral serverless filesystem.

The Sites plugin’s hosted server runtime uses Cloudflare Workers and does not provide the persistent Node filesystem this specification requires. This implementation therefore stays with the requested Node architecture.
