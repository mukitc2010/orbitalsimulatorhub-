# Post to a personal LinkedIn profile

The site posts one validated article to the owner's personal LinkedIn profile. It does not post as a LinkedIn organization or Page.

## When a post is published

`.github/workflows/publish-linkedin.yml` runs when a pull request is closed. It publishes only if all of these are true:

- the pull request was merged
- the head branch name starts with `automation/`
- the pull request has the `automated` label

It does not push to `main` and it does not deploy.

That trigger does not depend on `.github/workflows/daily-space-news.yml`. That workflow was removed because it pushed the news commit and ran `netlify deploy --prod`. It never opened a pull request, so it never started this LinkedIn job. The LinkedIn workflow still has a branch check for `automation/space-news`, but nothing in the remaining workflows creates that branch. The maintenance workflow opens `automation/maintenance` pull requests with the `automated` label. Those can reach this job, and the job skips them unless the diff adds a blog slug.

Posting only fires when an automated pull request merges. A daily post that does not wait for a pull request is not built. That would need a separate scheduled workflow.

## 1. Create a LinkedIn app

Open [linkedin.com/developers](https://www.linkedin.com/developers) and create an app.

The create-app form asks for a LinkedIn Page to associate with the app. Any Page you admin is enough. The posts themselves go to your personal profile, not to that Page.

## 2. Add products

On the app's Products tab, add both of these. They are self-serve and do not need LinkedIn review:

- **Share on LinkedIn**, which grants `w_member_social`
- **Sign In with LinkedIn using OpenID Connect**, which grants `openid` and `profile` so you can read your member id

## 3. Create a token

Use the OAuth token generator in the developer portal, or the standard 3-legged OAuth flow.

Request these scopes together:

```text
w_member_social openid profile
```

Copy the access token. Self-serve apps do not return a refresh token. The token expires after about 60 days. Put a reminder on your calendar to generate a new one before it expires.

## 4. Find the person URN

Call the userinfo endpoint with the token. The `sub` field is the member id.

```bash
curl -s https://api.linkedin.com/v2/userinfo \
  -H "Authorization: Bearer $LINKEDIN_ACCESS_TOKEN"
```

A response looks like:

```json
{ "sub": "abc123", "name": "Your Name" }
```

The person URN is `urn:li:person:` plus that `sub`:

```text
urn:li:person:abc123
```

## 5. Save the GitHub Actions secrets

In the repository: Settings, then Secrets and variables, then Actions.

Add:

- `LINKEDIN_ACCESS_TOKEN` — the token from step 3
- `LINKEDIN_MEMBER_URN` — `urn:li:person:...` from step 4

Do not add `LINKEDIN_ORGANIZATION_URN`. The script does not read it.

## 6. Test locally without posting

Put the same two values in `.env`, plus the slug of a post that exists in `client/src/data/canonicalPosts.json` or `client/src/data/spaceNews.json`.

```bash
BLOG_SLUG=vis-viva-equation-explained node scripts/post-to-social.js --dry-run
```

Dry run prints the JSON body and does not call LinkedIn. The `author` field must be your `urn:li:person:...` value. The text is the title, a blank line, the excerpt, a blank line, the article URL, a blank line, and the hashtags.
