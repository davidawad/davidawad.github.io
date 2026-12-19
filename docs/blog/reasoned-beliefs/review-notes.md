# Review notes: lint package block

`sdr-blog-post-lint validate` looks for these fields in the post body. They are kept here, not in the post, because a body comment leaks into /posts/<slug>/llms.txt (see docs/blog/formbook-at-scale/review-notes.md). To lint: concatenate the post and the block below, then run the linter on the result.

```
[CTA] Send David a dataset that shows a real discontinuity in belief stability at some ability score.
og:title: Do Americans reason their way to their beliefs?
og:description: same as frontmatter description
og:image: https://davidaw.ad/assets/blog/reasoned-beliefs/og.png
og:image:alt: Card reading "Do Americans reason their way to their beliefs?" over a bar split 38% policy and 62% groups, the times, or nothing (2016 ANES), with "No IQ cutoff in the data. Smart people just argue better."
og:image:width: 1200
og:image:height: 630
og:url: https://davidaw.ad/posts/reasoned-beliefs/
HN variant: Do Americans reason their way to their beliefs?
Distribution plan: Hacker News (original title, article URL), X (thread in social.md), LinkedIn (self-check list as hook). See docs/blog/reasoned-beliefs/social.md.
Repurposing note: quotable line, levels chart, thread summary in docs/blog/reasoned-beliefs/social.md.
David voice review: write-like-david + ai-writing verify + lint-prose recorded in docs/blog/reasoned-beliefs/checklist.md.
```
