# Intent

Agreed with the owner on 2026-12-14. Every agent working on the catalogue or the site reads this first; the rules in `.claude/agents/*.md` still apply.

## What the site is for

Historia Felis is a portfolio piece aimed at the art and museum world. It should be a delightful gallery whose curatorial judgement survives an expert's reading. Truth is the floor: a charming work with a shaky attribution, or an anecdote with one weak source, waits until it is verified or stays out.

The two outcomes to avoid are a public factual error and prose that reads as machine-written.

## Choosing artworks

- The cat is a real subject, though it may be a small one. A work qualifies if any of these holds: the holding museum's title, description or tags name the cat; the cat has a role in the scene (story, symbol, interaction); a detail crop of the cat would stand as a picture on its own.
- Public-domain rule stands: artist died 1955 or earlier and the work was made before 1931. Anonymous and ancient works qualify. One named exception: René Lalique cat models dated after 1930 stay (Lalique died 1945; the owner decided on 2026-12-14).
- Growth goes to gaps: thin eras (Medieval, Classical, Islamic, Prehistory), non-Western cultures (India, Persia, Africa, Southeast Asia, Korea, the Americas beyond Pre-Columbian) and under-represented media (textiles, ceramics, metalwork, photography, objects). There is no fixed quota.
- A cheap judge model scores each candidate on cat role, image, story and sourcing. Gap-filling for an era or culture stops when new candidates score below that era's median.

## What makes an entry delightful

A big, sharp image; a surprising sourced story; close looking that points at a detail the visitor would miss; connections to related works across cultures. Research agents propose connections as sourced links between works, and the warden decides how the site shows them.

## Text

- Shorter: every sentence carries a fact or a real observation.
- Human text first, layered: open texts (CC0 museum descriptions such as Cleveland and Rijksmuseum, public-domain books) reused verbatim with credit; short credited quotes where the text is not open; our own paraphrase only from human sources, never from model memory. The cheapest models do the fetching.
- An automated lint bans machine tells (stock triplets, "testament to", em dashes, stock openers).
- The same treatment applies to the existing entries, not only new ones.

## Review

Agents gate every batch. The owner sees 10 random entries plus every flag per batch.

## Site features and the warden

Feature work runs alongside gap-filling. An Opus warden is woken per feature milestone, never kept running:

`node C:/Users/szpon/.config/herdr-core/roles/role.mjs warden m --pool claude "Playbook: docs/intent.md. Milestone: <feature>"`

The warden guards design consistency (approved layouts, palette, wording rules), scope, code quality (bugs, performance, accessibility, mobile) and owns the feature roadmap. It interviews the owner with the grill-deep skill before planning, plans, reviews the merge, then stops.

## Done in six months

Visibly better balance across eras, cultures and media, judged by the owner; the roadmap features live; an expert-style spot-check of new entries that finds no embarrassing error.
