# Make orbitalsimulatorhub.com Live

The live site is served by **Netlify**. The domain is on **Namecheap**. To show Orbital Simulator Hub:

1. **Deploy the site** on Netlify from this repo.
2. **Point the domain** at that site in Namecheap DNS.

`netlify.toml` is the build config. It sets:

- **Build command:** `npm run build:client`
- **Publish directory:** `dist`
- **Functions directory:** `netlify/functions`

---

## Step 1: Deploy on Netlify

1. Push the project to **GitHub**.
2. Go to [app.netlify.com](https://app.netlify.com) and sign in (for example with GitHub).
3. Click **Add new site → Import an existing project** and connect the repo.
4. Netlify reads `netlify.toml`. Confirm the build command and publish directory match the file, then deploy.
5. Open the `*.netlify.app` URL and confirm the site works.

Pushes to the production branch build and deploy automatically. Do not run a separate deploy CLI from this repo's scripts.

---

## Step 2: Connect the domain

1. In the Netlify dashboard, open the site.
2. Go to **Domain management** and add:
   - `orbitalsimulatorhub.com`
   - `www.orbitalsimulatorhub.com`
3. Netlify shows the DNS records to use. Keep that page open for Step 3.

---

## Step 3: Update DNS in Namecheap

In **Namecheap**: **Domain List → Manage** for **orbitalsimulatorhub.com** → **Advanced DNS**.

1. Remove the current **URL Redirect** for `@` if it points at a parking page.
2. Remove the **CNAME** for `www` that points at `parkingpage.namecheap.com`.
3. Add the records shown on Netlify's **Domain management** page. They are typically an **A** record for `@` (the load balancer address Netlify displays) and a **CNAME** for `www` to the site's `*.netlify.app` hostname. Use the values Netlify shows; they can change.
4. Save the DNS changes.

---

## Step 4: Wait and check

- DNS can take from a few minutes up to 24–48 hours.
- In Netlify, the domain should show as verified once DNS has propagated.
- Open **https://orbitalsimulatorhub.com** and **https://www.orbitalsimulatorhub.com**. Both should show the site.
- Netlify issues HTTPS for the custom domain once DNS is correct.
