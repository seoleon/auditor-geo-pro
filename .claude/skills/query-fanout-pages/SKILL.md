---
name: query-fanout-pages
description: Step 3 of the AI citation skillpack. Maps query fan-out against the current sitemap, finds uncovered sub-queries, and creates new pages for the gaps without cannibalizing existing URLs.
---

# Query Fan-Out Pages (Step 3 of 3)

Answer engines break one prompt into several sub-queries and retrieve for each. A site gets cited more often when it has a clear best page for each sub-query. This skill finds the sub-queries the current sitemap does not cover and creates pages for them.

## Inputs

- Required: the current sitemap (URL or file).
- Optional but preferred: `citation-audit.md` from `ai-citation-audit` (primary queries and fan-out gaps per page), GSC query export, observed fan-out queries the user has captured from AI search tools.

## Process

1. **Build the coverage map.** Parse the sitemap. For each URL record: primary query (from the audit if available, otherwise fetch the page), silo/cluster, page type. Result: one primary query per URL.
2. **Pick seed queries.** Use the primary queries of pillar and money pages. Default to the top 10 by GSC clicks or audit priority. Confirm the seed list with the user if they are present.
3. **Extract the fan-out for each seed.** Collect sub-queries from, in order of trust:
   - *Observed:* fan-out queries the user captured from AI search tools, or queries visible when running the seed through a web search tool in this session.
   - *GSC:* long-tail and question queries the seed page already gets impressions for.
   - *Synthesized:* generate across these facets: definition, how-to, cost/pricing, comparison (X vs Y), alternatives, best-for-audience, use case, troubleshooting, requirements, recency (current year), and entity-specific (brand + attribute).
   Label every sub-query with its source: `observed`, `gsc` or `synthesized`. Aim for 10-20 per seed after removing duplicates.
4. **Map each sub-query to the sitemap.**
   - `covered`: an existing URL answers it directly.
   - `partial`: an existing URL touches it but has no extractable answer.
   - `gap`: nothing answers it.
5. **Apply anti-cannibalization rules.**
   - `partial` means expand the existing page (send it back to `ai-citation-implement` as a new fix). It does not get a new URL.
   - A `gap` gets a new page only if its intent is distinct from every existing primary query. Near-duplicates are merged into one page.
   - One primary query per new URL. No two new pages target the same query.
6. **Score each gap 0-100:** relevance to the seed's commercial intent (40), source strength (observed 30, gsc 20, synthesized 10), distinctness from existing pages (20), ease of producing real evidence for it (10).
7. **Checkpoint.** Present the ranked gap list and proposed URLs. If the user is present, wait for approval. If running unattended, proceed with the top 5 and say so at the top of the output.
8. **Create each approved page.** Write `fanout-pages/<slug>.md` with:
   - Proposed URL (inside the correct silo), title tag, meta description, H1.
   - H1 as the exact buyer question. Directly below it, a 40-60 word answer box (stable id, speakable) and 3-5 key-fact bullets.
   - Question-style H2s, each starting with a direct answer, then supporting detail.
   - One comparison table or checklist.
   - Evidence with sources and dates. Cite only URLs from the site's verified source list if it has one. Use `[VERIFY: what is needed]` where data is missing. Never invent statistics, quotes or product claims.
   - Internal links: up to the pillar page, across to 2-3 sibling pages, plus a list of existing pages that should link to this one, with suggested anchor text.
   - JSON-LD matching the visible content: FAQPage (main question plus 3 related), BreadcrumbList, and WebPage with speakable.
   - Visible last-updated date.

## Output

- `fanout-map.md`: coverage map, every sub-query with source label and status, gap scores, cannibalization decisions.
- `fanout-pages/<slug>.md`: one file per new page.
- `sitemap-additions.md`: new URLs by silo, plus the internal links to add on existing pages.
- Verification notes: which sub-queries were observed versus synthesized, which facts were checked, all open `[VERIFY]` placeholders.

## Rules

- Synthesized sub-queries are hypotheses. Never present them as real fan-out data or attach volumes to them.
- Do not create thin pages. If a gap cannot support at least 4 distinct answered questions, fold it into an existing page.
- New pages must score 80+ on the Step 1 rubric before they are called ready.
- Voice: direct, practitioner, de-slopified. No filler, no em dashes.
- Use the same fixed brand name, product phrase and facts file as Step 2.
- After new pages deploy, their FAQs go into `/llms.txt` and the sitemap is resubmitted through IndexNow.
- Never publish. Output is files for review.
