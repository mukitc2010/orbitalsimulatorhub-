# Move Orbital Simulator Hub to a new repository

Nothing here has been executed. Do not start until the owner says go.

This is a plan for mukithc. It describes a brand-new GitHub repository whose first commit is a snapshot of the cleaned `sandbox/all-features` tree. The old repository stays where it is. Nothing in this document deletes it, rewrites its history, or deploys the site.

## What you are deciding

The cleaned site lives on the branch `sandbox/all-features`. That branch still sits on top of a long history. The history contains a large Python virtualenv (about 250 MB), old `community/.next` build output, and a revoked key that used to be written into guide files. Those things are not in the files you would ship today. They are only in old commits.

A new repository with one fresh commit does not copy that history. The virtualenv blobs, the Next.js cache, and the revoked key stay behind in the old repository. The new repository starts from the files that are in the tree now.

Suggested repository name: `orbital-simulator-hub-v2`, under the GitHub account `mukithc`. You can pick another name. The commands below use that name. Change it in every URL if you choose something else.

## Visibility

Start the new repository as **private**.

The current source is already public, and the site is a public education project, so the new repository can be made public after you have looked at the snapshot and confirmed it has no keys in it. Private first means a stray file cannot be scraped in the minutes after the first push. Flip it to public from the GitHub repository settings when you are satisfied. Do that before you expect outside contributors or public forks.

## 1. Create the empty GitHub repository

On GitHub, as mukithc, create `orbital-simulator-hub-v2`.

Leave the README, the license, and the `.gitignore` boxes unchecked. GitHub must not make a first commit. If it does, the push in the next section will be rejected until you pull, and that pull would mix a second history into the snapshot.

## 2. Make the snapshot and push it

Run this from your own machine. It clones only `sandbox/all-features`, exports the files without `.git`, and creates a new repository whose only commit is that tree.

Use the remote that actually has the final `sandbox/all-features` you want. Today that branch is on the fork `mukitc2010/orbitalsimulatorhub-`. If you have copied the same branch onto `mukithc/orbitalsimulatorhub-`, use that URL instead.

```bash
SNAP=/tmp/orbital-simulator-hub-v2
rm -rf "$SNAP" /tmp/osh-branch-checkout
mkdir -p "$SNAP"

git clone --branch sandbox/all-features --single-branch \
  https://github.com/mukitc2010/orbitalsimulatorhub-.git \
  /tmp/osh-branch-checkout

git -C /tmp/osh-branch-checkout archive --format=tar HEAD | tar -x -C "$SNAP"

cd "$SNAP"
git init -b main
git add .
git status
```

Stop and read `git status`. You want the site source. You do not want a `.venv` directory, a `community/.next` directory, or a `.env` file that contains a real key. `git archive` only packs tracked files, so ignored junk from the old checkout is not included. If `git status` shows a real secret, delete that file, do not commit, and do not push.

```bash
git commit -m "Initial snapshot of the cleaned Orbital Simulator Hub site."
git remote add origin git@github.com:mukithc/orbital-simulator-hub-v2.git
git push -u origin main
```

That push is a normal first push. It is not a force push. The old repository is not modified by these commands.

`git archive` is the right tool here. Do not use `git filter-repo` or `git rebase` on the old repository. Those rewrite the old history. This plan leaves the old history untouched and simply does not copy it.

## 3. Continuous integration and pull request checks

`ci.yml` is already in the snapshot. On the new repository it runs on every pull request and on every push to `main`. The job is named `validate`. It installs dependencies, runs the tests, and runs `npm run build`.

There is no separate GitHub Actions file in this tree that deploys a preview. Previews come from Netlify once the site is linked to the new repository. Turn on Deploy Previews in the Netlify site settings. `ci.yml` is the required GitHub check. Netlify's preview is the place you look at the page.

After the first green run on `main`, open the repository on GitHub, go to Settings, then Branches, then add a rule for `main`:

- Require a pull request before merging.
- Require the status check `validate` to pass.
- Do not allow force pushes.
- Do not allow deletions.

You can also require a review from yourself. That matches the rule that nothing reaches `main` unless you merge it.

## 4. Repository secrets

GitHub does not copy secrets to a new repository. Add these secrets again on the new repository, under Settings, then Secrets and variables, then Actions. Names only:

- `LINKEDIN_ACCESS_TOKEN`
- `LINKEDIN_MEMBER_URN`

`GITHUB_TOKEN` is created by GitHub for each workflow run. You do not paste that one in.

`publish-linkedin.yml` also reads a variable named `LINKEDIN_API_VERSION`. If you do not set it, the workflow uses `202606`. Set the variable only if you want a different LinkedIn API version.

The LinkedIn workflow posts as the personal profile in `LINKEDIN_MEMBER_URN`. It does not push to `main` and it does not deploy the site.

## 5. Netlify

The production site is `orbital-simulator-hub`. It is on another Netlify team today. You have two choices. Do only one.

### Choice A: transfer the existing site

Transfer the site to the team that should own it, then change the linked repository to `mukithc/orbital-simulator-hub-v2` and the production branch to `main`.

The Netlify hostname stays the same. The domain already points at this site, so you do not change Namecheap. The HTTPS certificate stays with the site.

### Choice B: create a new site

Create a new Netlify site and link it to `mukithc/orbital-simulator-hub-v2`, production branch `main`.

You must change DNS. Until you do, the domain still opens the old site. See the DNS section below. Netlify will issue a new HTTPS certificate after the domain is attached and DNS points at the new site. Wait until the certificate says it is provisioned before you treat the new site as live.

### Build settings

These already match `netlify.toml` and `.nvmrc`. Set them on the site if the UI asks, and let the file keep them after that:

- Build command: `npm run build:client`
- Publish directory: `dist`
- Functions directory: `netlify/functions`
- Node version: `22.23.4`

`build:client` rebuilds the RSS feed and the browser bundle. It does not prerender pages.

### Environment variables

Set these on the Netlify site. Names only. Copy the values from the place you already keep them. Do not put the service-role key in any variable that starts with `VITE_` or `NEXT_PUBLIC_`.

- `ANTHROPIC_API_KEY`
- `OPENAI_API_KEY`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_ACCOUNTS_ENABLED`
- `VITE_DAILY_LEADERBOARD`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

The `VITE_` variables are baked into the browser bundle at build time. After you change one, trigger a new deploy. The server-only keys are available to functions and must not be given the `VITE_` prefix.

Turn on Deploy Previews for pull requests. For a public repository, decide whether fork pull requests may build. If they can, do not expose the service-role key to those builds.

## 6. Domain and DNS

The apex domain and `www` are at Namecheap. Both are CNAMEs to the current Netlify site. The public site is `https://www.orbitalsimulatorhub.com`.

If you transferred the existing site (choice A), leave the Namecheap records alone. They already point at that site. HTTPS stays as it is.

If you created a new site (choice B), update both records so the apex and `www` CNAME to the new site's Netlify hostname. Do this only when the new site's deploy is one you have opened and checked on its `*.netlify.app` address. After Namecheap updates, Netlify provisions the certificate. DNS can take a while to move. Do not delete the old records until the new certificate is in place and the domain opens the new deploy.

## 7. Supabase

Apply the SQL files in this order, in the Supabase SQL editor, against the project you intend to use:

1. `supabase/migrations/001_schema.sql`
2. `supabase/migrations/002_rls.sql`
3. `supabase/migrations/003_theme_and_events.sql`
4. `supabase/migrations/004_learner_progress.sql`
5. `supabase/migrations/005_profile_privacy.sql`

`seed.sql` is optional sample data. Skip it if this project already has real rows.

`supabase/migrations/006_drop_main_site_tables.sql` drops `blog_posts`, `newsletter_signups`, and `page_feedback`. Run it only after you have looked at those tables and confirmed they are empty or unused. Do not run it as part of the first setup.

If accounts are turned on, add the live site URL to the Supabase Auth redirect allow list. If you use Deploy Previews with accounts, add the preview URL pattern as well. Use the anon key in the browser. The service-role key stays on the server.

## 8. Everything that still points at the old project

Search Console can keep the same property, because the domain is not changing. After the new deploy is what the domain serves, resubmit the sitemap.

Search the new tree and the old README for links to the old GitHub repository. Update badges or documentation links in the new repository. On the old repository, add a short note at the top of the README that points at the new repository. Do that with a normal commit on the old repository when you are ready. Do not delete the old repository.

LinkedIn posts and other social posts already published will keep their old links. Those links are the public site URL, which stays the same if the domain does not change. You only need new social links if a post linked to a GitHub file on the old repository.

## 9. Keep the old repository

Do not delete the old repository. It is the backup, and it is the only place the old history still exists.

When the new repository builds, the domain serves it, and you have clicked through the home page, the simulator, and a blog post, you may archive the old repository. Archiving makes it read-only. It does not delete it. You can unarchive if you need it again.

## 10. Verification

Do these before you send the domain to a new site, and again after DNS moves:

- GitHub Actions on the new repository: `validate` is green on `main`.
- A pull request cannot be merged while `validate` is failing, and `main` rejects force pushes.
- The Netlify deploy log shows `npm run build:client`, publish directory `dist`, and Node `22.23.4`.
- The `*.netlify.app` address opens the home page, `/simulator`, and one blog post. The simulator introduction and the 3D stage are visible. The home heading is visible without a long blank wait.
- `https://www.orbitalsimulatorhub.com/sitemap.xml` and the RSS feed load.
- If accounts or the leaderboard are on, a preview or the live site can reach Supabase with the anon key, and the service-role key is not visible in the browser bundle.
- LinkedIn posting still uses the personal profile secret names above, and you have not stored the token in the repository.

## 11. Rollback

If you transferred the existing site and the new deploy is wrong, redeploy the last good Netlify publish of that same site. DNS does not change.

If you created a new site and already changed Namecheap, put the apex and `www` CNAMEs back to the old Netlify site. The old site is still there because you did not delete it. HTTPS for the old site remains the old certificate. Wait for DNS to move back, then open the domain and confirm it shows the old deploy.

The new GitHub repository can stay up while you roll the domain back. It does not have to be deleted to undo a bad cutover.

## What this plan does not do

It does not merge `sandbox/all-features` into `main` on the old repository. It does not run the SQL. It does not change Namecheap. It does not create the GitHub repository or the Netlify site. It does not print secret values. Start only when you say go.
