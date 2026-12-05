# Daily Space News Editor

Procedure for the `content` agent. Covers Earth, Mars, Neptune, Mercury, Venus, Jupiter, Saturn, Uranus, Moon and general spaceflight.

The agent fetches official NASA, JPL and ESA RSS/Atom feeds. It checks source URLs and publication dates, excludes future or over-48-hour-old articles, deduplicates titles and URLs against published roundups, groups headlines by topic, and creates at most one daily website post. No language model or AI key is required. It publishes short attributed headlines and links rather than claiming to independently verify the reporting. Planet classification is keyword-based and can miss implicit planet references.

If no new stories qualify, no post is created. If every feed fails, the run fails without changing content. Partial failures are disclosed. No-news planet sections explicitly say no eligible headline was found; they do not imply nothing happened. Original publication dates remain visible separately from the roundup date.

## Run locally

Python 3.9+ with IANA timezone data is required (GitHub Ubuntu includes it). On Windows, install `tzdata` if `America/New_York` is unavailable.

```
npm run news:preview
npm run news:test
npm run news:generate
```

Preview is read-only. Generate writes `client/src/data/spaceNews.json`, which is included in the existing blog pages and RSS generator. Roundup headlines are sourced from the preceding 48 hours. If fewer than four qualify, the desk fills the roundup with the latest official headlines from the preceding 7 days and says so. Published items are not repeated. Roundups older than two days are deleted from the news page and from `spaceNews.json`. Today and yesterday stay.

## Daily automation and LinkedIn

The daily workflow that committed the roundup on `main` and deployed production has been removed. News dates still use America/New_York. Generate a roundup locally with `python scripts/space-news/agent.py --write`. It does not push or deploy.

`publish-linkedin.yml` posts to the owner's personal profile when a merged pull request comes from a branch named `automation/…` and carries the `automated` label. It does not run on a timer, and it does not push or deploy. Setup is in `docs/LINKEDIN-PERSONAL-POSTING.md`.

Configure repository secrets `LINKEDIN_ACCESS_TOKEN` (`w_member_social`) and `LINKEDIN_MEMBER_URN` (`urn:li:person:<id>`). Configure repository variable `LINKEDIN_API_VERSION` with a supported YYYYMM API version; default is 202606. Tokens expire after about 60 days. Never put credentials in code or chat.

LinkedIn requests are not automatically retried because an ambiguous timeout could duplicate a successful post. Check the personal profile before rerunning a failed publication job. Local checks use `--dry-run` and do not call the Posts API.

Sources: https://www.nasa.gov/rss-feeds/ ; https://www.jpl.nasa.gov/rss/ ; https://www.esa.int/Services/RSS_Feeds ; https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api ; https://learn.microsoft.com/en-us/linkedin/marketing/versioning
