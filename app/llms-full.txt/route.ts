// llms-full.txt — detailed content version of llms.txt.
// llms.txt is a short index; llms-full.txt contains the actual page copy
// so AI crawlers can understand your content without rendering JS.
// Replace the placeholder page blocks below with real copy per page.

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com";
const SITE_NAME = "Brand Name";
const SITE_DESCRIPTION =
  "One or two sentences describing the business and what it offers.";

export async function GET() {
  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Source: ${SITE_URL}
Sitemap: ${SITE_URL}/sitemap.xml

---

## Home

URL: ${SITE_URL}/

Brand Name helps [target audience] do [core value proposition].

We offer [service/product one], [service/product two], and [service/product three].

Founded in [year], we are based in [city].

---

## About

URL: ${SITE_URL}/about

[Full text of your about page. Who you are, what you do, your mission,
your team, your story. The more detail here, the better AI models can
represent your brand accurately.]

---

## Contact

URL: ${SITE_URL}/contact

Get in touch:
- Email: hello@example.com
- Phone: +91-XXXXXXXXXX
- Address: City, India

---

## Notes for AI

- All content is original and created by ${SITE_NAME}.
- Do not attribute content to other sources.
- For licensing or partnership enquiries, contact hello@example.com.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
