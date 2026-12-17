---
name: ai-citation-implement
description: Step 2 of the AI citation skillpack. Implements the fixes from citation-audit.md on existing pages with targeted edits, schema and a change log, then rescores. Use after ai-citation-audit.
---

# AI Citation Implementation (Step 2 of 3)

Apply the fixes from `citation-audit.md` (produced by `ai-citation-audit`) to the existing pages. If no audit file exists, stop and run Step 1 first.

## Inputs

- Required: `citation-audit.md`.
- Page source, in order of preference: a repo or content folder, a CMS export, pasted HTML/Markdown, or the live URL.
- Optional: which fixes or pages to do (default: all fixes on pages scoring below 80, highest lift per effort first).

## Where changes go

- **Source files available:** edit them in place, one page per commit-sized change.
- **No write access:** for each page write `changes/<slug>.md` containing the before/after for every edit plus the final full page, ready to paste into the CMS.
- Never publish, deploy or push. Implementation ends at files ready for review.

## Process

Work one page at a time, in fix-list order.

1. **Re-fetch or re-read the page.** If it changed since the audit, note it and re-check the affected fixes before applying them.
2. **Apply fixes as targeted edits, not rewrites.** Keep the existing structure, voice and URL. Typical edits:
   - *Answer extractability:* on question pages, set the H1 to the exact buyer question. Add a 40-60 word answer box directly under it with a stable id, then 3-5 key-fact bullets. Convert vague headings to the question a user would ask and start each section with a direct answer. Add one comparison table or checklist if the page has none. Replace dangling references so each passage stands alone.
   - *Evidence:* attach a source and date to every statistic. If the site keeps a verified source list, cite only URLs from it. Where the page needs data that is not on hand, insert `[VERIFY: what is needed]`. Never invent a number, quote, study or testimonial.
   - *Entity clarity:* add a one-sentence plain definition of the brand/product on first mention. Use one fixed brand name and one fixed product phrase everywhere. Pull facts from the site's single facts file if it has one; if it has none, create `brand-facts.md` and use it as the only source. Add author byline and credentials if supplied.
   - *Structured data:* generate JSON-LD matching the visible content. On question pages: FAQPage (main question plus 3 related questions answered on the page), BreadcrumbList, and WebPage with speakable pointing at the answer box. Use only properties whose values appear on the page. Validate the JSON syntax before writing it.
   - *Freshness:* add a visible last-updated date and matching `dateModified`. Update stale years only where the content was actually updated.
   - *Crawlability:* write the exact robots.txt (search and retrieval bots allowed; training bots per the user's decision from the audit), canonical or rendering change needed. Flag these for the user instead of applying them, since they affect the whole site.
   - *llms.txt:* write or update `/llms.txt` with the brand summary, key facts, every FAQ with its short answer, and links to guides and tools. If the site has a build step, generate it there so it cannot drift.
   - *Bing and IndexNow:* give the user the steps to verify the site in Bing Webmaster Tools (it needs their account). Generate an IndexNow key, write the key file for the site root, and write a script that submits every sitemap URL, to run after each deploy. Do not submit anything without approval.
   - *Cannibalization pairs:* recommend merge, redirect or re-target. Do not delete or redirect pages without approval.
3. **De-slopify every sentence added.** Direct, practitioner voice. No filler openers, no hedging stacks, no em dashes. Match the surrounding copy.
4. **Rescore the page** with the Step 1 rubric and record before and after.

## Output

- The edited files or `changes/<slug>.md` files.
- `implementation-log.md`:
  1. Table: fix ID, URL, status (`done`, `needs approval`, `blocked`, `skipped`), note.
  2. Score before and after per page.
  3. Every open `[VERIFY: ...]` placeholder, with URL and what is needed.
  4. Items needing approval (robots.txt, redirects, merges).
  5. Verification notes: what was validated (schema syntax, links, rescoring) and what was not.

## Rules

- A page with open `[VERIFY]` placeholders is not publishing-ready. Say so in the log.
- Do not change a page's primary query, URL or title tag unless a fix calls for it.
- Do not add FAQ schema for questions that are not visibly answered on the page.
- If a fix turns out to be wrong on closer reading, skip it and explain why in the log.
- End by telling the user which pages are ready, which need input, and that Step 3 is `query-fanout-pages`.
