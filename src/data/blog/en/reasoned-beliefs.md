---
author: David Awad
pubDatetime: 2026-12-18T12:00:00Z
title: Do Americans reason their way to their beliefs?
slug: reasoned-beliefs
postSlug: reasoned-beliefs
featured: false
draft: true
tags:
  - politics
  - psychology
  - epistemology
  - data
ogImage: "/assets/blog/reasoned-beliefs/og.png"
description: "Most Americans don't hold political views for policy reasons. There's no IQ cutoff below which beliefs vanish, and smart people aren't exempt either."
canonicalURL: "https://davidaw.ad/posts/reasoned-beliefs/"
---

Most Americans don't arrive at their political opinions by reasoning about policy. They pick a team, and the opinions come with the jersey. But the version I wanted to prove, that there's some IQ line below which people have no grounded beliefs at all, isn't supported by the data. And the people above that imaginary line turn out to be worse at it in an interesting way.

I went into this expecting to write a much meaner post. The data had other plans.

> A scoping note before anyone gets mad: everything below is about political and social beliefs, because that's what the surveys measure. Nobody is running a national panel on whether your plumber has well-grounded beliefs about pipes.

---

## How many Americans can explain politics in terms of policy?

About four in ten, on a good year.

The classic test comes from Philip Converse's 1964 essay [The Nature of Belief Systems in Mass Publics](https://doi.org/10.1080/08913810608443650). Instead of handing people a multiple choice quiz, the American National Election Studies (ANES) asks open-ended questions: what do you like and dislike about each party and each candidate? Then a human reads the answers and sorts each respondent into a level:

- **Ideologues and policy wonks** explain their likes and dislikes with an actual framework (liberal/conservative, the scope of government) or with at least three concrete policy positions.
- **Group benefits** people talk about which groups a party is good or bad for ("they're for the working man").
- **Nature of the times** people judge parties by whether things are going well.
- **No issue content** people say things like "I like his wife" or "he's the lesser of two evils."

Martin Wattenberg at UC Irvine recoded these answers from 1980 through 2016 ([working paper](https://escholarship.org/uc/item/0qk46102), later published in [Critical Review](https://doi.org/10.1080/08913811.2019.1690223)). His Table 1, covering the entire ANES sample:

![Stacked bar chart of the share of ANES respondents in each level of conceptualization from 1980 to 2016. Ideologues or policy wonks rise from 23 percent in 1980 to 38 percent in 2016; the remaining 62 percent in 2016 are group benefits (30), nature of the times (16) and no issue content (16).](/assets/blog/reasoned-beliefs/charts/levels.png)

_Source: Wattenberg (2019), Table 1, ANES open-ended responses, entire sample. Data and Vega-Lite spec: [levels.csv](/assets/blog/reasoned-beliefs/data/levels.csv), [levels.vl.json](/assets/blog/reasoned-beliefs/charts/levels.vl.json)._

In 2016, 38% of respondents described politics in policy or ideological terms. The other 62% talked about groups, the times, or nothing at all. That's _up_ a lot from 23% in 1980, and Wattenberg attributes roughly half of the increase to more Americans going to college.

So yes: most people, asked to say why they like a party, don't give you a policy reason.

---

## Do their opinions even stay put?

This is where the fight in political science has been going on for fifty years.

Converse noticed that when you ask the same people the same policy question two years apart, a lot of them give a different answer. His read was that many people don't have an opinion at all, they generate one on the spot because a guy with a clipboard asked. In 1975 Christopher Achen fired back in the APSR ([Mass Political Attitudes and the Survey Response](https://doi.org/10.2307/1955282)): most of that wobble, he argued, is measurement error from vague questions, not empty heads.

The best recent answer comes from Freeder, Lenz and Turney in the Journal of Politics ([2019](https://doi.org/10.1086/700005)). Their trick was to check whether people know "what goes with what," Converse's phrase for knowing which positions bundle together on the left and the right. People who know the bundles and agree with their party hold stable views. People who don't, don't. Their conclusion, across decades of US and UK panels, in their words: "only about 20%–40% hold stable views on many policy issues," and the instability "arises not primarily from measurement error but from instability in the opinions themselves."

Score one for Converse, and for my original suspicion.

---

## Where do the other opinions come from?

Mostly from the team.

The cleanest demonstration is Barber and Pope's [Does Party Trump Ideology?](https://doi.org/10.1017/S0003055418000795) in the American Political Science Review. Donald Trump has, at various points, taken both the liberal and the conservative side of issues like the minimum wage, guns and health care. That makes him a perfect experimental instrument. The authors surveyed about 1,300 Americans ([BYU summary](https://news.byu.edu/news/does-political-party-trump-ideology)) and randomly told some respondents Trump's liberal position, some his conservative position, and some nothing.

People moved toward whatever Trump said, in _either_ direction. The groups most likely to follow were low-knowledge respondents, strong Republicans, Trump approvers and self-described conservatives. From the abstract: "group loyalty is the stronger motivator of opinion than are any ideological principles." Self-described conservatives endorsing a liberal policy because their guy endorsed it is about as clean a demonstration as you're going to get.

This is not a Republican thing. Gabriel Lenz's book [Follow the Leader?](https://doi.org/10.7208/chicago/9780226472157.001.0001) shows the same pattern across many campaigns: voters first choose a politician, then adopt that politician's positions. Achen and Bartels built a whole book, [Democracy for Realists](https://doi.org/10.1515/9781400888740), around the idea that voters (including well-informed ones) mostly reason from group identity and partisan loyalty, and adjust their policy views and even their factual beliefs to fit.

---

## So is there an IQ cutoff?

No. At least not one anybody has found, and the evidence points the other way.

Cognitive ability matters. Stig Rasmussen found in [Political Research Quarterly](https://doi.org/10.1177/1065912916662357) that in a US online (MTurk) sample and a Danish sample (where intelligence came from draft board testing), cognitive ability predicted ideological voting about as strongly as political knowledge does, which is the strongest predictor the field had. Wattenberg found college graduates in 1980 were over 7 times as likely to be ideologues or wonks as people without a high school diploma.

But every one of these relationships is a slope, not a cliff. Here's Wattenberg's Table 3a, average percent correct on factual political knowledge questions by level:

![Horizontal bar chart of mean percent correct on ANES political knowledge questions, 2008 to 2016, by level of conceptualization: concept ideologues 62, policy wonks 56, group benefits 41, nature of the times 35, no issue content 27.](/assets/blog/reasoned-beliefs/charts/knowledge.png)

_Source: Wattenberg (2019), Table 3a, ANES 2008-2016. Data and spec: [knowledge.csv](/assets/blog/reasoned-beliefs/data/knowledge.csv), [knowledge.vl.json](/assets/blog/reasoned-beliefs/charts/knowledge.vl.json)._

The closest thing to a direct test is a 2025 paper by Adam Panish in the British Journal of Political Science, [Informed or Overwhelmed?](https://doi.org/10.1017/S0007123425000055). He used three ANES panels and the Wordsum vocabulary test (a 10 to 14 word vocabulary quiz political scientists use as a stand-in for verbal ability). For people with high verbal ability, consuming more political information goes with more constrained, more stable opinions. For people with low verbal ability, more information goes with _less_ constraint and stability, mostly on technical issues like the size of government. That's a real and slightly brutal finding: for some people, more news makes their politics less coherent.

But Panish models it as a continuous interaction across the whole ability range and reports it at the 5th and 95th percentiles. There's no break point where beliefs switch off, and he flags that the design is cross-sectional, so it can't prove causation.

If I want to claim "below IQ X, a cohort holds no grounded beliefs," I'd need a visible discontinuity in stability or constraint at some ability score. Nobody has shown one, and the shape of every curve I found argues against it.

---

## Does being smart get you out of it?

This is the part that ruined my original thesis.

Dan Kahan and coauthors asked a nationally representative sample of US adults about climate change risk and measured their science literacy and numeracy ([Nature Climate Change, 2012](https://doi.org/10.1038/nclimate1547)). The most scientifically literate respondents weren't more likely to converge on the evidence. They were the most _polarized_ by cultural group. In a follow-up ([Judgment and Decision Making, 2013](https://doi.org/10.1017/S1930297500005271)), the subjects who scored highest on the Cognitive Reflection Test "were the most likely to display ideologically motivated cognition."

Myside bias is the habit of judging evidence by whether it agrees with you. Keith Stanovich, Richard West and Maggie Toplak reviewed the research on it ([Current Directions in Psychological Science, 2013](https://doi.org/10.1177/0963721413480174)). Its magnitude "shows very little relation to intelligence." In one of their own studies they split respondents into higher and lower cognitive ability groups across 15 policy positions that showed a bias. In their words: "On not one of them was the myside bias smaller in the higher cognitive ability group." (Caveat: that sample was university students, so the range of ability is narrower than the country's.)

Mercier and Sperber offer a decent explanation for why ([Behavioral and Brain Sciences, 2011](https://doi.org/10.1017/S0140525X10000968)): reasoning may have evolved mainly to win arguments and persuade other people, not to find truth on your own. If that's right, a higher IQ buys you a better lawyer for whatever your team already believes. It doesn't buy you a judge.

So the smart people mostly have _reasons_. Whether those reasons are the cause of the belief or a brief written afterward is a different question, and the evidence says it's often the brief.

---

## Is following the team dumb?

Not necessarily, and it's worth steelmanning.

Arthur Lupia studied California voters facing five complicated insurance reform initiatives in 1988 ([APSR, 1994](https://doi.org/10.2307/2944882)). Voters who knew little about the policy details but knew which side the various interest groups (including the insurance industry) were on voted a lot like the voters who knew the details. Using a trusted cue is a shortcut, and shortcuts are how everybody handles a world with too many questions in it. I don't personally derive my beliefs about vaccine safety from first principles either. I trust a process.

The difference between a good shortcut and no reasoning at all is whether you'd notice when the cue points the wrong way. Barber and Pope's conservatives who adopted liberal positions because Trump said so are the case where the shortcut stopped tracking anything.

---

## What the evidence supports

Here's the claim I can defend, and the one I'd put money on:

**A majority of Americans don't hold political opinions for policy reasons (about 6 in 10 by the ANES coding, with only 20 to 40% holding stable views on many issues), and a lot of the rest is team loyalty. But there's no IQ cutoff below which beliefs disappear. Sophistication rises smoothly with ability and education, and high ability mostly makes people better at defending their team's beliefs, not freer of them.**

A quick way to check yourself, which is the only practical takeaway here:

1. Can you name the strongest argument for the other side of your view, in terms its holders would accept?
2. Can you name the evidence that would change your mind?
3. Did you hold this view before your side's leaders started saying it?

If the answers are no, no and "no, actually," congratulations, you're a normal American. So am I, on plenty of issues.

If you know of a dataset that shows a real discontinuity in belief stability at some ability score, send it to me. The ANES data is public at [electionstudies.org](https://electionstudies.org/), and I'd love to be proven wrong in the meaner direction.

For more on what it even means to know something, I wrote about [the modern theory of knowledge](https://davidaw.ad/posts/07-16-The-Modern-Theory-of-Knowledge/) a while back, and about [how markets teach you to make decisions under uncertainty](https://davidaw.ad/posts/3-8-lessons-from-markets-on-decision-making/).

Ah well. Thanks for reading ~

---

### Sources

All links checked 2026-12-18 (DOIs verified against Crossref metadata).

1. Converse, P. (1964). The Nature of Belief Systems in Mass Publics. Reprinted in Critical Review 18 (2006). https://doi.org/10.1080/08913810608443650
2. Achen, C. (1975). Mass Political Attitudes and the Survey Response. APSR 69(4). https://doi.org/10.2307/1955282
3. Wattenberg, M. (2019). The Changing Nature of Mass Belief Systems. UC Irvine CSD working paper, https://escholarship.org/uc/item/0qk46102 ; Critical Review 31(2), https://doi.org/10.1080/08913811.2019.1690223
4. Freeder, S., Lenz, G., Turney, S. (2019). The Importance of Knowing "What Goes with What." Journal of Politics 81(1). https://doi.org/10.1086/700005
5. Barber, M., Pope, J. (2019). Does Party Trump Ideology? APSR 113(1). https://doi.org/10.1017/S0003055418000795
6. Lenz, G. (2012). Follow the Leader? University of Chicago Press. https://doi.org/10.7208/chicago/9780226472157.001.0001
7. Achen, C., Bartels, L. (2016). Democracy for Realists. Princeton University Press. https://doi.org/10.1515/9781400888740
8. Rasmussen, S. (2016). Cognitive Ability Rivals the Effect of Political Sophistication on Ideological Voting. Political Research Quarterly. https://doi.org/10.1177/1065912916662357
9. Panish, A. (2025). Informed or Overwhelmed? British Journal of Political Science 55, e58. https://doi.org/10.1017/S0007123425000055
10. Kahan, D. et al. (2012). The polarizing impact of science literacy and numeracy on perceived climate change risks. Nature Climate Change 2. https://doi.org/10.1038/nclimate1547
11. Kahan, D. (2013). Ideology, motivated reasoning, and cognitive reflection. Judgment and Decision Making 8(4). https://doi.org/10.1017/S1930297500005271
12. Stanovich, K., West, R., Toplak, M. (2013). Myside Bias, Rational Thinking, and Intelligence. Current Directions in Psychological Science 22(4). https://doi.org/10.1177/0963721413480174
13. Mercier, H., Sperber, D. (2011). Why do humans reason? Behavioral and Brain Sciences 34(2). https://doi.org/10.1017/S0140525X10000968
14. Lupia, A. (1994). Shortcuts Versus Encyclopedias. APSR 88(1). https://doi.org/10.2307/2944882
