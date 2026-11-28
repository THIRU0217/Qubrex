# Deploying Qubrex to GitHub Pages (qubrex.in)

Every push to `main` builds and publishes the site through
`.github/workflows/deploy.yml`. Follow these steps once, in order.

## 1. Replace the old repository

The first repository history contained enquiry records, so it must be replaced.

1. On GitHub, open `THIRU0217/Qubrex` > Settings > General > Delete this repository.
2. Create a new **public**, **empty** repository named `Qubrex` (no README, no `.gitignore`).
3. From the project folder, push the clean branch:

   ```bash
   git push -u origin clean-main:main
   ```

4. Make the local `main` match it (your files are not touched):

   ```bash
   git reset clean-main
   ```

If the push is rejected with a message about the `workflow` scope, give your
GitHub access token that permission and push again.

## 2. Turn on GitHub Pages

1. Repository > Settings > Pages > Build and deployment > Source: **GitHub Actions**.
2. Repository > Actions > **Deploy to GitHub Pages** > **Run workflow**.
   (The run triggered by the first push may fail because Pages was not on yet.)

The site is built for the root of a domain, so the temporary
`thiru0217.github.io/Qubrex/` address will not display correctly.

## 3. Verify and add the domain on GitHub

1. Your GitHub profile menu > Settings > Pages > **Add a domain** > `qubrex.in`.
   GitHub shows a TXT record. Add it in GoDaddy, then click Verify. This stops
   others from claiming your domain.
2. Repository > Settings > Pages > Custom domain: `qubrex.in` > Save.

## 4. Update DNS in GoDaddy

GoDaddy > My Products > `qubrex.in` > DNS.

Remove the two current `A` records for `@` (`3.33.130.190` and `15.197.148.33`).
They may appear as "Parked" or "WebsiteBuilder". If they cannot be deleted,
disconnect the parked page, website builder or forwarding first.

| Type  | Name | Value                |
|-------|------|----------------------|
| A     | @    | 185.199.108.153      |
| A     | @    | 185.199.109.153      |
| A     | @    | 185.199.110.153      |
| A     | @    | 185.199.111.153      |
| AAAA  | @    | 2606:50c0:8000::153  |
| AAAA  | @    | 2606:50c0:8001::153  |
| AAAA  | @    | 2606:50c0:8002::153  |
| AAAA  | @    | 2606:50c0:8003::153  |
| CNAME | www  | thiru0217.github.io  |

A `www` record already exists: edit it instead of adding a second one.

**Do not change** the `NS`, `SOA`, `_dmarc` or `zoho-verification` records.

## 5. Enable HTTPS

DNS changes usually take under an hour, sometimes up to 48. When Settings > Pages
shows the DNS check as successful, tick **Enforce HTTPS**. The certificate can
take up to 24 hours to become available.

## 6. Check the live site

- `https://qubrex.in` and `https://www.qubrex.in` open the home page.
- A course page opens directly and survives a refresh.
- **Send via WhatsApp** opens a chat to 9150232601 with the details filled in.
- **Send via Email** opens a draft to qubrexedu@gmail.com.

## 7. Email for info@qubrex.in (separate from the website)

`qubrex.in` has no `MX` records, so mail to `info@qubrex.in` is not delivered.
A Zoho verification record exists, so finish setup in the Zoho Mail admin
console: create the mailbox, then add the `MX`, SPF and DKIM records it shows.
For the India region these are normally:

| Type | Name | Value                         | Priority |
|------|------|-------------------------------|----------|
| MX   | @    | mx.zoho.in                    | 10       |
| MX   | @    | mx2.zoho.in                   | 20       |
| MX   | @    | mx3.zoho.in                   | 50       |
| TXT  | @    | v=spf1 include:zoho.in ~all   |          |

Use the values from your Zoho console if they differ.

## How enquiries work now

The visitor sends the enquiry from their own WhatsApp or email app. The website
stores nothing, assigns no reference number and updates no Excel sheet.
`server.ts` and `backend-springboot/` remain in the project but are not used by
the published site.

## Local commands

```bash
npm ci --legacy-peer-deps
npm run dev      # local server
npm run lint     # type check
npm run build    # production build in dist/
```
