# Checklist report: reasoned-beliefs

Post: `src/data/blog/en/reasoned-beliefs.md` (draft: true). Checked 2026-12-18.
Idea record: social-content `sc-20261219-does-the-average-american-hold-any-belie`.

Tools: `ai-writing` verify on the post flags two items, both kept on purpose (see 29). `bin/lint-prose --profile prose` is clean. `ai-writing` verify on `social.md` is clean. `sdr-blog-post-lint validate` (built 2026-12-18 at dotfiles 36dae4f4909) prints "PASS: deterministic blog-post checks" on the post concatenated with the package block in `review-notes.md` (the block is kept out of the post body so it doesn't leak into llms.txt). On the bare post it fails only the package-field checks (16, 18, 26-29), as designed.

## Core claim (Commander's Intent)

A majority of Americans don't hold political opinions for policy reasons (62% of 2016 ANES respondents didn't describe parties or candidates in policy or ideological terms; only about 20 to 40% hold stable views on many issues), and much of the rest is team loyalty. But no IQ cutoff exists in the evidence: sophistication rises smoothly with ability, and higher ability doesn't reduce myside or motivated reasoning.

Reader promise: a reader who suspects "most people don't think" leaves with the actual numbers, the reason the IQ-threshold version fails, and a three-question self-check.

Testable form of David's original question: an IQ cutoff would show up as a discontinuity in belief stability or constraint at some ability score (for example Wordsum in the ANES panels). Panish (2025) models ability as a continuous interaction and reports none; no study found shows one.

## Headline candidates (sdr-headline-hook-writer)

| # | Candidate | Verdict |
|---|---|---|
| 1 | Do Americans reason their way to their beliefs? | **Chosen.** 47 chars, the core noun phrase, honest question the post answers in sentence one. HN-safe. |
| 2 | Most Americans don't reason their way to political beliefs | True and declarative (David's style), but drops the IQ half. Used as the opener. |
| 3 | Is there an IQ cutoff for having real beliefs? | Strong curiosity gap, but the answer is "no," so the headline sells a premise the post rejects. |
| 4 | Smart people don't reason better about politics, they argue better | Overclaims: the evidence is about myside/motivated reasoning, not all reasoning. |
| 5 | 62% of Americans can't explain politics in policy terms | Number in title; "can't" overstates (the measure is "didn't, when asked"). |
| 6 | Your beliefs came with the jersey | Cute, vague, fails check 1. |

## The 30 checks

| # | Check | Result |
|---|---|---|
| 1 | Title carries core noun phrase, shares words with first paragraph | PASS ("reason", "beliefs", "Americans") |
| 2 | [J] Reader-centered promise / curiosity gap | PASS: answers a question the reader has |
| 3 | No ALL CAPS or "!" in title | PASS |
| 4 | No title number | PASS |
| 5 | No site name; unique title/meta | PASS |
| 6 | Title <= 60 (47), meta <= 155 (149) | PASS |
| 7 | First two sentences state the claim | PASS |
| 8 | [J] One core; every H2 serves it | PASS: H2s go count -> stability -> source -> IQ -> smart people -> steelman -> claim |
| 9 | H2s are questions or claims | PASS (all six are questions, last is "What the evidence supports") |
| 10 | Concrete example/named source per section | PASS |
| 11 | Every statistic has an inline link that loads | PASS with note: DOIs verified against Crossref metadata 2026-12-18; doi.org and several publishers return 403 to curl (bot block), so HTTP 200 was confirmed only for eScholarship, BYU and Pew-type pages |
| 12 | Numbers have unit and base | PASS (lint); captions and the Table 3a line were reworded to carry % units |
| 13 | [J] Surprising fact in first screen | PASS: the smart-people twist is set up in paragraph one |
| 14 | [J] Story with character/challenge/outcome | EXCEPTION: no personal anecdote available; David's own suspicion is the frame. Barber & Pope's Trump-cue experiment serves as the case |
| 15 | Quant argument has chart + alt + source | PASS: two charts, alt text, visible source line, CSV + spec linked |
| 16 | One primary CTA | PASS: "send me a dataset that shows a discontinuity" ([CTA] marker in review-notes.md) |
| 17 | [J] Reusable take-away | PASS: three-question self-check |
| 18 | og:* present, image dims verified | PASS: layout emits og:title/description/url/image and twitter:card; og.png 1200x630 verified. NOTE: layout does not emit og:image:alt (site-wide gap, not fixed here) |
| 19 | Canonical set; slug short, lowercase, no date | PASS: `reasoned-beliefs`, canonicalURL set |
| 20 | >= 2 descriptive internal links | PASS: modern theory of knowledge; markets and decision making |
| 21 | Article JSON-LD | N/A: not validated; template not inspected |
| 22 | Byline and date | PASS (author, pubDatetime) |
| 23 | Paragraph/sentence length | PASS (lint: no line over 45 words; long paragraphs were split) |
| 24 | [J] Jargon defined at first use | PASS: ANES, levels, myside bias, Wordsum, CRT named in context |
| 25 | [J] No unsourced claim | PASS with notes: "Nobody is running a national panel on... pipes" and the self-check are framing, not factual claims. Lupia wording kept to "interest groups (including the insurance industry)" per secondary summaries; exact effect sizes not quoted |
| 26 | HN variant uses original title and URL | PASS (social.md) |
| 27 | [J] Distribution plan, 1-3 channels | PASS (HN, X, LinkedIn) |
| 28 | Repurposing note | PASS (quotable line, chart, thread) |
| 29 | Voice passes write-like-david | PASS with two deliberate ai-writing flags: an "antithesis" match inside a direct quote from Freeder et al., and "no, actually" in a joke. No em dashes |
| 30 | [J] Conflicts with earlier posts | None found |

## Caveats worth keeping in mind at review

- Wattenberg's level coding is one author's coding for 2008-2016 (and recodes of Knight/Jacoby for 1980-2000). Numbers come from the UC Irvine working paper (2019-09-12) tables; the Critical Review version's PDF text had its numbers stripped, so the published tables were not cross-checked.
- "Nature of the times" respondents are judging parties by performance; that's retrospective voting, which some scholars treat as reasonable. The post doesn't call it irrational.
- Stanovich's 15-position result is from university students (restricted ability range), stated in the post.
- Rasmussen's US sample is MTurk, not representative; the post says so.
- Freeder et al. full text was not read (paywalled); quotes come from the abstract via OpenAlex.

## Sources (verified 2026-12-18)

See the Sources list at the bottom of the post. DOIs resolved via api.crossref.org (title, journal, year, authors matched); Freeder et al. abstract via api.openalex.org; Wattenberg and Stanovich full texts read; Barber & Pope via APSR abstract plus BYU summary; Panish via Cambridge core reader and Crossref abstract.
