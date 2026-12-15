---
title: AI Points and what happens when you run out
description: AI Points are a monthly allowance that only applies when the instance pays for the AI. Calls on your own provider never use them.
category: plans
order: 4
updated: '2026-11-25'
---

# AI Points and what happens when you run out

**AI Points** are markoto's unit for AI that someone else pays for: 1000
points equal one US dollar of model usage. They only come into play when a
capability is paid for by the operator of the instance, that is, when the
operator set a default model with their own provider key.

- **Using your own provider** ([Settings → AI provider](/docs/ai/provider)): your provider bills you directly and **nothing that runs on it counts against AI Points**. There is no markoto-side cap on your own key.
- **Using an operator-paid default** (common on self-hosted instances): each person has a monthly allowance, set by the operator. It refills on the 1st of each month (midnight UTC).
- **Web search and page reading** are always paid for by the instance, so they use AI Points for everyone, also with your own provider: [a web search](/docs/ai/web-search) is 5 points, [reading a page](/docs/ai/fetch-url) 1 point. When the points are used up, the AI carries on without the web.
- **On markoto.app** the writing assistant runs on the [free AI allowance](/docs/ai/overview#the-free-ai-allowance-on-markotoapp) until you connect your own provider: 500 AI Points a month on the free plan, refilled on the 1st of each month, while the shared monthly pool lasts. Pro and the Team and Business plans include a larger monthly allowance (see the [pricing page](/pricing)).

The points meter in the top bar only appears when something you can do is
operator-paid. If you have both your own keys and an operator default, the
meter says that calls on your own key don't use points. If everything runs on
your own provider, the top bar shows **Your own AI provider** instead; click
it for a link to your provider settings. Either way, the panel that opens
also lists your [storage and workspace limits](/docs/plans/limits#what-limits-a-plan-sets).

## When the allowance is used up

The AI bar says so plainly: no silent downgrade to a worse model and no
silent failure. It also writes a short note into the document where the AI
would have answered. What you can do:

- **Wait** until the allowance refills on the 1st of the next month.
- On markoto.app the free allowance can also end for everyone at once when the shared monthly pool is used up; the AI bar then says *"This month's free AI allowance is used up"*. It comes back with the monthly refill, and your own provider keeps working in the meantime.
- **Connect your own provider** for the writing assistant; it is unaffected by the cap.
- **Ask the instance operator** to raise the allowance (the free AI budget in the [self-hosting guide](https://github.com/markoto-app/markoto/blob/main/docs/SELF-HOSTING.md#limits) on a self-hosted instance).
- **Upgrade** to a plan with a larger allowance: on markoto.app, Pro and the Team and Business workspace plans ([plans](/docs/plans/limits)). The AI bar shows an Upgrade button.

## Not the same as the safety limits

Each AI session also has fixed safety limits that protect against runaway
loops (at most 50 steps, 5 generated images, 10 web searches and 10 page
reads). They apply to everyone, on every provider, and are not tied to
points. A normal prompt uses a few steps.

## What's next

- [What the AI can do, and what it needs](/docs/ai/overview)
- [Connect your own AI provider](/docs/ai/provider)
- [Plans](/docs/plans/limits)
