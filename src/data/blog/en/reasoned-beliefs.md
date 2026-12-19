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

Most Americans don't arrive at their political opinions by reasoning about policy. They pick a team, and the opinions come with the jersey.

But the version I wanted to prove, that there's some IQ line below which people hold no grounded beliefs at all, isn't in the data. And the people far above that imaginary line turn out to be no better at it, and sometimes worse.

I went into this expecting to write a much meaner post. The data had other plans.

> A scoping note before anyone gets mad: everything below is about political and social beliefs, because that's what the surveys measure. Nobody runs a national panel on whether your plumber has grounded beliefs about pipes.

---

## How many Americans can explain politics in terms of policy?

About four in ten, on a good year.

The classic test comes from Philip Converse's 1964 essay [The Nature of Belief Systems in Mass Publics](https://doi.org/10.1080/08913810608443650). It's built on open-ended questions in the American National Election Studies (ANES).

There's no multiple choice. People are asked what they like and dislike about each party and each candidate. Then a human reads the answers and sorts each respondent into a level:

- **Ideologues and policy wonks** explain their likes and dislikes with a framework (liberal/conservative, the scope of government) or with at least three concrete policy positions.
- **Group benefits** people talk about which groups a party is good or bad for ("they're for the working man").
- **Nature of the times** people judge parties by whether things are going well.
- **No issue content** people say things like "I like his wife" or "he's the lesser of two evils."

Martin Wattenberg at UC Irvine recoded these answers from 1980 through 2016 ([working paper](https://escholarship.org/uc/item/0qk46102), later in [Critical Review](https://doi.org/10.1080/08913811.2019.1690223)). His Table 1, for the entire ANES sample:

![Stacked bars of ANES respondents by level of conceptualization, 1980 to 2016. Ideologues or policy wonks go from 23 percent in 1980 to 38 percent in 2016; in 2016 the rest are group benefits 30, nature of the times 16, no issue content 16.](/assets/blog/reasoned-beliefs/charts/levels.png)

_Source: Wattenberg (2019), Table 1, % of ANES respondents, coded from open-ended answers. Data: [levels.csv](/assets/blog/reasoned-beliefs/data/levels.csv). Spec: [levels.vl.json](/assets/blog/reasoned-beliefs/charts/levels.vl.json)._

In 2016, 38% of respondents described politics in policy or ideological terms. The other 62% talked about groups, the times, or nothing at all.

That's _up_ a lot from 23% in 1980. Wattenberg attributes roughly half of the increase to more Americans going to college.

So yes: most people, asked why they like a party, don't give you a policy reason.

---

## Do their opinions even stay put?

This is where political science has been fighting for fifty years.

Converse noticed that if you ask people the same policy question two years apart, many give a different answer. His read: many people don't have an opinion at all. They generate one on the spot because a guy with a clipboard asked.

In 1975 Christopher Achen fired back in the APSR ([Mass Political Attitudes and the Survey Response](https://doi.org/10.2307/1955282)). Most of that wobble, he argued, is measurement error from vague questions, not empty heads.

The best recent answer comes from Freeder, Lenz and Turney in the Journal of Politics ([2019](https://doi.org/10.1086/700005)). Their trick was to check whether people know "what goes with what," Converse's phrase for which positions bundle together on the left and the right.

People who know the bundles and agree with their party hold stable views. People who don't, don't. Across decades of US and UK panels, their conclusion is that "only about 20%–40% hold stable views on many policy issues."

And the instability, in their words, "arises not primarily from measurement error but from instability in the opinions themselves."

Score one for Converse, and for my original suspicion.

---

## Where do the other opinions come from?

Mostly from the team.

The cleanest demonstration is Barber and Pope's [Does Party Trump Ideology?](https://doi.org/10.1017/S0003055418000795) in the American Political Science Review. Donald Trump has taken both the liberal and the conservative side of issues like the minimum wage, guns and health care. That makes him a perfect experimental instrument.

The authors surveyed about 1,300 Americans ([BYU summary](https://news.byu.edu/news/does-political-party-trump-ideology)). They randomly told some respondents Trump's liberal position, some his conservative position, and some nothing.

People moved toward whatever Trump said, in _either_ direction. The groups most likely to follow were low-knowledge respondents, strong Republicans, Trump approvers and self-described conservatives.

From the abstract: "group loyalty is the stronger motivator of opinion than are any ideological principles." Self-described conservatives endorsing a liberal policy because their guy did is about as clean as this gets.

This isn't a Republican thing. Gabriel Lenz's book [Follow the Leader?](https://doi.org/10.7208/chicago/9780226472157.001.0001) finds the same pattern across many campaigns: voters choose a politician first, then adopt that politician's positions.

Achen and Bartels built a whole book, [Democracy for Realists](https://doi.org/10.1515/9781400888740), around the same idea. Voters (including well-informed ones) mostly reason from group identity and partisan loyalty, then adjust their policy views and even their factual beliefs to fit.

---

## So is there an IQ cutoff?

No. At least not one anybody has found, and the evidence points the other way.

Cognitive ability matters. Stig Rasmussen ([Political Research Quarterly, 2016](https://doi.org/10.1177/1065912916662357)) used a US online (MTurk) sample and a Danish sample with draft board intelligence scores. Cognitive ability predicted ideological voting about as strongly as political knowledge, the strongest predictor the field had.

Wattenberg found that in 1980, college graduates were over 7 times as likely to be ideologues or wonks as people without a high school diploma.

But every one of these relationships is a slope, not a cliff. Here's Wattenberg's Table 3a: the average % of factual political knowledge questions people at each level got right.

![Bars of mean percent correct on ANES political knowledge questions, 2008 to 2016, by level: concept ideologues 62, policy wonks 56, group benefits 41, nature of the times 35, no issue content 27.](/assets/blog/reasoned-beliefs/charts/knowledge.png)

_Source: Wattenberg (2019), Table 3a, mean % correct, ANES 2008-2016. Data: [knowledge.csv](/assets/blog/reasoned-beliefs/data/knowledge.csv). Spec: [knowledge.vl.json](/assets/blog/reasoned-beliefs/charts/knowledge.vl.json)._

The closest thing to a direct test is Adam Panish's 2025 paper in the British Journal of Political Science, [Informed or Overwhelmed?](https://doi.org/10.1017/S0007123425000055). He used three ANES panels and Wordsum, a short vocabulary quiz political scientists use as a stand-in for verbal ability.

For people with high verbal ability, consuming more political information goes with more constrained, more stable opinions. For people with low verbal ability, more information goes with _less_ constraint and stability, mostly on technical issues like the size of government.

That's a real and slightly brutal finding: for some people, more news makes their politics less coherent.

But Panish models ability as a continuous interaction across its whole range, reported for people at the 5th and 95th percentiles of ability. There's no break point where beliefs switch off. He also flags that the design can't prove causation.

To claim "below IQ X, a cohort holds no grounded beliefs," I'd need a visible jump in stability or constraint at some ability score. Nobody has shown one, and the shape of every curve I found argues against it.

---

## Does being smart get you out of it?

This is the part that ruined my original thesis.

Dan Kahan and coauthors asked a representative sample of 1,540 US adults about climate change risk ([Nature Climate Change, 2012](https://doi.org/10.1038/nclimate1547)). They also measured science literacy and numeracy.

The most scientifically literate respondents weren't more likely to converge on the evidence. They were the most _polarized_ by cultural group.

In a follow-up ([Judgment and Decision Making, 2013](https://doi.org/10.1017/S1930297500005271)), the subjects who scored highest on the Cognitive Reflection Test "were the most likely to display ideologically motivated cognition."

Myside bias is the habit of judging evidence by whether it agrees with you. Keith Stanovich, Richard West and Maggie Toplak reviewed the research ([Current Directions in Psychological Science, 2013](https://doi.org/10.1177/0963721413480174)). Its magnitude "shows very little relation to intelligence."

In one of their own studies they split people into higher and lower cognitive ability groups across 15 policy positions. Their words: "On not one of them was the myside bias smaller in the higher cognitive ability group."

> Caveat: that sample was university students, so the range of ability is narrower than the country's.

Mercier and Sperber have a decent explanation ([Behavioral and Brain Sciences, 2011](https://doi.org/10.1017/S0140525X10000968)). Their hypothesis is that the function of reasoning is to devise and evaluate arguments meant to persuade, not to find truth on your own.

If that's right, a higher IQ buys you a better lawyer for whatever your team already believes. It doesn't buy you a judge.

So the smart people mostly have _reasons_. Whether those reasons caused the belief or are a brief written afterward is a different question, and the evidence says it's often the brief.

---

## Are people just saying whatever sounds acceptable?

There's a popular version of this theory where people don't believe anything, they just say whatever they think other people want to hear. Women get singled out a lot in that version.

There's a real effect, but it's smaller than the folklore.

People do keep quiet in public. In a 2020 Cato/YouGov poll, 62% of Americans said the political climate stops them from saying things they believe, up from 58% in 2017 ([Cato, 2020](https://www.cato.org/survey-reports/poll-62-americans-say-they-have-political-views-theyre-afraid-share)). That's a lot of people biting their tongues at Thanksgiving.

But biting your tongue at Thanksgiving isn't lying to an anonymous survey. Blair, Coppock and Moor pooled 30 years of list experiments, a survey design that lets you admit something without anyone knowing it was you, and compared them with asking directly ([APSR, 2020](https://alexandercoppock.com/blair_coppock_moor_2020.pdf)).

Direct answers usually land within 10 percentage points of the list-experiment results, and nearly match them on prejudice. The gap is bigger on things like vote buying and opinions about authoritarian governments.

On the gender question, women do give more socially approved answers on some measures. 

In ethics surveys, women look more ethical than men, but most of that gap disappears once you control for the tendency to give approved answers ([Dalton and Ortegren, 2011](https://link.springer.com/article/10.1007/s10551-011-0843-8)).

And women say "don't know" more often on political knowledge quizzes where men guess, which makes the knowledge gap look bigger than it is ([Mondak and Anderson, 2004](https://surveyinsights.org/?p=16162)). That's a difference in confidence, not in honesty.

So people hide their opinions in public but mostly report them on anonymous surveys. That's what I'd expect if they really hold the opinions and are just being careful, not if they believe nothing at all.

---

## Is following the team dumb?

Not necessarily, and it's worth steelmanning.

Arthur Lupia studied California voters facing five complicated insurance reform initiatives in 1988 ([APSR, 1994](https://doi.org/10.2307/2944882)). Voters who knew little about the details, but knew which side the interest groups (including the insurance industry) were on, voted a lot like the voters who knew the details.

A trusted cue is a shortcut, and shortcuts are how everybody handles a world with too many questions in it. I don't derive my beliefs about vaccine safety from first principles either. I trust a process.

The difference between a good shortcut and no reasoning at all is whether you'd notice when the cue points the wrong way. Barber and Pope's conservatives adopting liberal positions because Trump said so are the case where the shortcut stopped tracking anything.

---

## What the evidence supports

Here's the claim I can defend, and the one I'd put money on.

**Most Americans don't hold their political opinions for policy reasons.** About 6 in 10 didn't describe politics in policy terms in 2016, and only 20 to 40% hold stable views on many issues. A lot of what's left is team loyalty.

**But there's no IQ cutoff below which beliefs disappear.** Sophistication rises smoothly with ability and education, and high ability mostly makes people better at defending their team's beliefs, not freer of them.

A quick way to check yourself, which is the only practical takeaway here:

- Can you name the strongest argument for the other side of your view, in terms its holders would accept?
- Can you name the evidence that would change your mind?
- Did you hold this view before your side's leaders started saying it?

If the answers are no, no and "no, actually," congratulations, you're a normal American. So am I, on plenty of issues.

If you know of a dataset that shows a real discontinuity in belief stability at some ability score, send it to me. The ANES data is public at [electionstudies.org](https://electionstudies.org/), and I'd love to be proven wrong in the meaner direction.

For more on what it even means to know something, I wrote about [the modern theory of knowledge](https://davidaw.ad/posts/07-16-The-Modern-Theory-of-Knowledge/) a while back. There's also [what markets teach about making decisions under uncertainty](https://davidaw.ad/posts/3-8-lessons-from-markets-on-decision-making/).

Ah well. Thanks for reading ~

---

### Sources

All links checked 2026-12-18 (DOIs verified against Crossref metadata, one lookup per source).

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
15. Cato Institute / YouGov (2020). Poll: 62% of Americans Say They Have Political Views They're Afraid to Share. https://www.cato.org/survey-reports/poll-62-americans-say-they-have-political-views-theyre-afraid-share
16. Blair, G., Coppock, A., Moor, M. (2020). When to Worry about Sensitivity Bias. APSR 114(4). https://doi.org/10.1017/S0003055420000374
17. Dalton, D., Ortegren, M. (2011). Gender Differences in Ethics Research: The Importance of Controlling for the Social Desirability Response Bias. Journal of Business Ethics 103(1). https://doi.org/10.1007/s10551-011-0843-8
18. Mondak, J., Anderson, M. (2004). The Knowledge Gap: A Reexamination of Gender-Based Differences in Political Knowledge. Journal of Politics 66(2). https://doi.org/10.1111/j.1468-2508.2004.00161.x
