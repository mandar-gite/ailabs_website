---
title: "AI contract review: what it should do before you trust it"
seoTitle: "AI contract review: what to check first"
description: "AI contract review can check every supplier clause against your own policy. What it should do before you trust it with third party risk, from a real build."
pubDate: 2026-12-01
author: "Mandar Gite"
category: "Guide"
tags: ["AI contract review", "third party risk", "contract review checklist", "data protection", "procurement"]
featured: false
draft: false
image: "/og-ai-contract-review.jpg"
faq:
  - question: "Can AI review contracts on its own?"
    answer: "A good tool flags clauses, names the rule each one touches and suggests a verdict. A reviewer makes the final call on every clause."
  - question: "What does an AI contract review tool need from us?"
    answer: "Your policy documents, which become the checklist, and past reviews where a person accepted, changed or rejected a clause."
  - question: "How does AI contract review fit third party risk management?"
    answer: "Much of a supplier's risk is written in its contract. AI contract review checks every clause against your security and data protection rules, so the third party risk team starts from the clauses that need attention."
  - question: "Does a cloud AI read our contracts?"
    answer: "That depends on where the model runs. In the build described here, it runs on a dedicated virtual machine with a GPU that the company contracts, and only its security team can see the contracts and findings."
  - question: "What should a contract review checklist cover?"
    answer: "The policy documents a contract must meet, the obligations in them, your past decisions on similar clauses, and which verdicts always need a person."
---
*A supplier contract can run to nearly 200 clauses. Here's what an AI reviewer has to show before your team relies on it, from a system we built for a global energy and automation company.*

![AI contract review: a supplier contract checked clause by clause against your rulebook, with an unsure clause passed to a person](/images/blog/ai-contract-review.jpg)

AI contract review promises to read a contract faster than any person can. Speed is the easy part. The hard part is a reviewer who can tell, for every flag, why it's there and whether to trust it.

This article walks through what AI contract review should do before your security, legal or procurement team leans on it. The example is Contract Risk Radar, a system we built to check supplier contracts against a company's own policy.

## Why supplier contracts are hard to review

A large company signs contracts with hundreds of suppliers. Each contract has to meet the company's security and data protection rules.

At the company we worked with, those rules sit in 3 policy documents: terms and conditions, security rules and a data protection agreement. Together they hold 133 obligations. A single supplier contract can run to nearly 200 clauses.

Reviewers read each contract line by line, trying to remember which rule each clause touched. Every contract waited for the few people who knew the rules best.

The risk is a quiet one. A clause that weakens a rule and slips through leaves the company exposed for the life of the contract.

## What AI contract review is

AI contract review is software that reads a contract and points a person to the clauses that need attention.

A general chatbot can summarise a contract. It doesn't know your policy, and it can't explain its call the way a reviewer has to. A review tool worth using is built around your own rules and your own past decisions.

## How AI contract review works, step by step

Contract Risk Radar runs in 3 layers.

1. **Your policy becomes a checklist.** The policy library is read once and turned into a list of 133 obligations.
2. **The contract becomes clauses.** A new contract is split into clauses, and each clause is checked against each obligation.
3. **Each flag gets a status and a suggested verdict.** The status says how the clause stands against the obligation: Present, Weakened, Contradicted or Absent. The suggested verdict says what to do about it: Accept, Modify, Replace, Reject or Escalate.

Every flag names the obligation behind it, so the reviewer starts from a reason they can check.

## 5 things it should do before you trust it

### 1. Learn from your reviewers' past decisions

Your reviewers have already made calls on real clauses, with reasons. Those decisions are the best guide a tool can have.

Contract Risk Radar matches each clause to the closest past reviewer decisions. A contract is never matched against its own past review, so the findings show how the system handles a contract it hasn't seen.

### 2. Say less when it's unsure

The main design choice was how much to let the system say.

It offers replacement wording only for Modify or Replace verdicts, only at medium or high confidence, and only where a past decision has replacement text to draw on. When it isn't sure, it escalates the clause to a person.

The most useful thing an AI reviewer can say is "I'm not sure".

### 3. Give the same answer twice

Run Contract Risk Radar on the same contract twice and you get the same findings. That makes a review repeatable and auditable, including when someone asks later why a clause was accepted.

Every result is also checked against a fixed format before it's saved, so a malformed answer gets caught on the way in.

### 4. Leave the final call with a person

The output is a draft for a reviewer, never a decision. The reviewer keeps the final call on every clause.

What changes is where the reviewer starts. They open a list of flagged clauses, each tied to the rule it touches, in place of a blank read of the whole contract. A contract now takes minutes to run.

### 5. Keep the contracts where you control them

Supplier contracts hold commercial terms and security details. Where the model runs decides where that data goes.

For this company, the models run on a dedicated virtual machine with a GPU that the company contracts, so its contracts are checked on its own infrastructure. Only its security team can see the contracts and the findings. The client owns what we build.

## Where it fits in third party risk management

Third party risk management asks whether each supplier can be trusted with your systems and your data. Much of that answer is written in the contract.

The data processing agreement is a good example. It's where a supplier commits to how it'll handle personal data on your behalf. If the supplier's wording quietly weakens a commitment, the risk sits in your supplier list until someone finds it.

AI contract review gives the people running third party risk a first reader for every contract, checked against the same rules every time.

## What to consider before you start

- **Your rules have to be written down.** The tool can only check obligations it can read. If your policy lives in people's heads, start there.
- **Your past decisions are the asset.** Your reviewers' history helps a tool make calls closer to those your team would make.
- **Decide what the tool may suggest.** Some verdicts can be suggestions. Others, like rejecting a clause, may always need a person.
- **Ask where the data goes.** A model your team doesn't control is a supplier too.

<div class="takeaway">

## A takeaway for us all

The value of AI contract review lies in how it handles doubt. A tool that ties every flag to a rule, learns from your experts' past calls and hands the unclear cases back to them is one your reviewers can work with.

The speed comes after that trust.

</div>

<div class="callout">

## Here's what you can do

Use this as a short contract review checklist before you pick a tool.

1. **List the policy documents a contract has to meet,** and count the obligations in them.
2. **Gather past reviews** where a person accepted, changed or rejected a clause, with their reasons.
3. **Decide which verdicts a tool may suggest,** and which always go to a person.
4. **Time 1 full contract review today,** so you can tell later whether anything changed.

</div>

## Start with your own contracts

Every company's policy is different, so the useful test is on your own contracts and rules.

At 72° AI LABS, we begin with a free 1-week Discovery. We look at how contracts move through review today and agree on 1 problem worth solving. Then we build a paid proof of concept (PoC) over 2-3 weeks: a small proof against a target we agree up front, using your own data. The client owns what we build.

The full story of this build is in the [Contract Risk Radar case study](/case-studies/contract-risk-radar/). [Talk to us](/#contact).

## FAQ

**Can AI review contracts on its own?**
A good tool flags clauses, names the rule each one touches and suggests a verdict. A reviewer makes the final call on every clause.

**What does an AI contract review tool need from us?**
Your policy documents, which become the checklist, and past reviews where a person accepted, changed or rejected a clause.

**How does AI contract review fit third party risk management?**
Much of a supplier's risk is written in its contract. AI contract review checks every clause against your security and data protection rules, so the third party risk team starts from the clauses that need attention.

**Does a cloud AI read our contracts?**
That depends on where the model runs. In the build described here, it runs on a dedicated virtual machine with a GPU that the company contracts, and only its security team can see the contracts and findings.

**What should a contract review checklist cover?**
The policy documents a contract must meet, the obligations in them, your past decisions on similar clauses, and which verdicts always need a person.
