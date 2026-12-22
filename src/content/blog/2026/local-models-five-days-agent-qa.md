---
title: "I gave two local models five days to break a live web app"
author: "Tomas Hajek"
pubDatetime: 2026-12-10T18:00:00+01:00
featured: false
draft: false
tags:
  - ai
  - agents
  - qa
  - software-testing
description: "DeepSeek and Qwen ran five days of QA on a live web app, and about 95% of the findings I sampled were real bugs. The slow part was the wait between a merged fix and a deployed one."
---

I gave two local models five days to break a live web app.

I expected them to give up on the first screen. The app is a design editor where you build document templates, and that is the part where I would not trust someone new on the team for a week. My guess was that they would lose the thread and wait for instructions.

![The template editor with an insurance cover letter open in the editor. A notice at the top says another user is editing the same draft and offers to continue in view-only mode or take over.](/assets/img/2026/local-models-five-days-agent-qa/design-editor-session.png)

They did not. They tested table configurations with headers and column spans. They typed a 256-character template name. They set the browser to 400% zoom and went through the page again. Those are the inputs a human tester stops trying after the third odd case.

161 sessions across DeepSeek V4.1 Flash and Qwen 3.8 Flash, 284 findings. Afterwards I sampled the reports to see how much was noise. About 95% of what I checked was real: two reproductions, a screenshot or a response body, and then my own check.

The fixes that came back were small. Ten lines sometimes, a hundred usually. Most fix pull requests came with a screenshot of the screen before the change, the same screen after it, and a short screen recording. Another model reviewed each one in a fresh session and ran the tests before and after, and 80 of the 166 pull requests came back blocking in the first round with findings I could reproduce.

Reviewing them was not the problem. I automated the merges on the simple ones early, and read the handful the agent was unsure about.

One failure from that week is worth fixing before you start. A tester that does not know which build it is on will report fixed bugs as broken. Give the tester the build hash. Then it can say "not on this build" instead of filing a bug.

The surprise was the models: DeepSeek V4.1 Flash and Qwen 3.8 Flash, both running on hardware at home, did work I would have paid someone for, at no cost per token.

What slowed us down was the distance between a merged fix and a deployed one. I fixed it with faster merges.

After the run I went through the sessions and the fixes and wrote down what went wrong. Then I turned it into a skill: briefs for the tester, the fixer and the reviewer, a run folder, a known-issues list, and evals.

The evals are a small notes app with eight planted issues and 51 checks. With the skill, three setups passed 96%, 98% and 92% of them. Without it, 55%, 61% and 63%. The first version I wrote was twice as long, scored about the same, and used 39 to 51% more tokens.

If you have a web app and a free weekend, take a skill and run it.

https://github.com/hajekt2/qa-sweep
