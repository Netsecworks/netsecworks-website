NETSECWORKS SOLUTIONS — CLOUDFLARE PAGES WEBSITE

CONTENTS
- index.html, styles.css, script.js: responsive website
- functions/api/enquiry.js: Cloudflare Pages Function that sends enquiries to contact@netsecworks.com through Resend

DEPLOY
1. Keep the folder structure intact, especially functions/api/enquiry.js.
2. In Cloudflare Pages, create a NEW deployment by uploading the contents of this folder (not the enclosing folder). The root must contain index.html and the functions folder.
3. If your existing Pages project was created using Direct Upload, confirm that the dashboard's upload flow supports Pages Functions. If it does not, connect a Git repository and deploy this folder using the Pages Git integration. Pages Functions are deployed from the /functions directory.
4. In Resend, verify a domain you control and create an API key: https://resend.com/
5. In Cloudflare Pages > your project > Settings > Variables and Secrets, add:
   RESEND_API_KEY = your Resend API key (mark as secret)
   MAIL_FROM = NetSecWorks Website <website@netsecworks.com>
   Use MAIL_FROM only after website@netsecworks.com (or the sending domain) is verified in Resend.
6. Ensure contact@netsecworks.com is a working inbox. The form sends notifications there. The visitor's email is set as Reply-To.
7. Deploy and test the form. Check inbox and spam folder.

IMPORTANT EMAIL / DNS NOTES
- Do not change nameservers or delete DNS records blindly. Preserve MX records for your email provider.
- Resend requires domain verification records (typically SPF/DKIM; follow the exact records Resend provides). Do not create conflicting SPF records. If your domain already has SPF, merge the include according to the email provider's instructions rather than adding a second SPF record.
- The initial fallback sender onboarding@resend.dev is for testing only; verify your own sending domain and set MAIL_FROM before production use.
- This is not a visual editor. Edit the source files and redeploy, or connect Git for automatic deployments.
- No phone number, office address, customer logos, certifications or unverified service claims have been invented. Add only confirmed business details.
