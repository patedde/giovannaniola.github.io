# Publishing articles

Articles are ordinary Markdown files in `src/content/blog/it/` (Italian) and `src/content/blog/en/` (English). Use a plain text editor such as VS Code. For a new article, copy the template into a new `.md` file in the correct folder. Use a short name such as `my-topic.md`.

## Fill in the top of the file

The lines between the two `---` markers are the article settings. Keep the quotes around text and dates. Leave `draft: true` while writing and reviewing.

| Field | What to enter |
| --- | --- |
| `title`, `description` | Required. Write a distinct headline and a short summary in the article language. |
| `lang`, `slug` | Required. Use `it` or `en` to match the folder. The slug becomes the last part of the address. Use lowercase letters, digits and single hyphens, and make it unique within that language. |
| `publishedAt` | Required. Use a date in `YYYY-MM-DD` format. Put the actual publication date here before publishing. |
| `category` | Required. Choose `adhd`, `schema-therapy`, `anxiety` or `wellbeing`. |
| `draft` | Required. Use `true` for drafts and `false` for approved articles. |
| `updatedAt` | Optional. Use the same date format when making a substantive update. It must be on or after publication. |
| `translationKey` | Optional. Give both versions the same short identifier and category. Use the key for only one pair. |
| `tags` | Optional. Use a list such as `[daily-life, routines]`. Tags do not create archive pages. |
| `image`, `imageAlt` | Optional as a pair. Save an approved WebP in `src/assets/blog/` and use a path such as `../../../assets/blog/my-topic.webp`. Describe the illustration in the language of the article. Share the file across translations. |
| `relatedService` | Optional. Choose `adhd`, `schema`, `anxiety` or `online`. The site selects the correct localised address. |

Write below the second marker. Use `##` for sections and `###` for subsections. The site uses the title as the H1. Use ordinary Markdown for links, tables, lists and images. For inline images, use an approved local image with meaningful alt text. Put clinical references at the end under `## References` or `## Riferimenti` and link to each source.

## Preview and review

1. Open a terminal in the project folder. Use Node.js 24 and run `npm ci` to install the locked dependencies.
2. Run `npm run dev -- --host 127.0.0.1`. Open the local URL printed by Astro and add `/en/blog/my-topic/` or `/it/blog/my-topic/`, replacing `my-topic` with the slug. Drafts are available only by direct address in development and show a draft banner. Keep the server on localhost and stop it with Ctrl+C.
3. Review both languages for clinical accuracy, tone, references, link destinations, privacy, and illustration rights and alt text. Check the headline, mobile layout and call link. The initial six drafts need professional approval.
4. Production builds omit drafts even when you previously previewed a draft in development. Drafts never appear in the public listings, related links or sitemap. `draft: true` prevents website publication. Draft Markdown files committed to a public GitHub repository remain public, including in its Git history. Draft status provides no confidentiality or access control. Never store confidential material in the repository.

## Publish, update or withdraw

- To publish an approved article, set its actual publication date and change `draft: true` to `draft: false`. Use a date no later than today in UTC. The build rejects future dates on public articles. There is no scheduled publication.
- To publish a translation, approve it independently and repeat the same process. One language may go live before the other. When both are live the site links them directly.
- To update an article, edit its Markdown and set `updatedAt` for substantive changes. Keep the slug stable so existing links continue to work.
- To withdraw an article, set `draft: true` again. The next deployment removes its page and public references. Search engines may take time to update their records.
- Run `npm run build` and then `npm run preview` to check the static output locally. After review, use the repository’s existing GitHub Actions deployment process. The Blog links in navigation and the footer always open the localised index. An empty index shows a coming-soon message, uses `noindex` and stays out of the sitemap. Publishing the first article in a language makes that index indexable and adds both the index and article to the sitemap.

## Copyable template

```markdown
---
title: "Article headline"
description: "A short, specific description of the article."
lang: en
slug: my-topic
publishedAt: "2026-12-13"
category: wellbeing
draft: true
# translationKey: my-topic
# updatedAt: "2026-12-13"
# tags: [daily-life]
# image: "../../../assets/blog/my-topic.webp"
# imageAlt: "Describe the approved illustration."
# relatedService: online
---

Write the opening paragraph here.

## First section

Write the article here.

## References

- Author or organisation. [Source title](https://example.com/).
```
