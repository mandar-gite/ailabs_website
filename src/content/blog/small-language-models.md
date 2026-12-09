---
title: "Control where your documents go: when a small model on your laptop is enough"
seoTitle: "Small Language Models vs LLMs for Business"
description: "Small language models now run on a laptop or office server. An SLM vs LLM guide for owners: what each does well, where small models fall short, how to test one."
pubDate: 2026-12-09
author: "Mandar Gite"
category: "Guide"
tags: ["small language models", "SLM vs LLM", "offline AI", "private AI", "Ollama"]
featured: false
draft: false
image: "/og-small-language-models.jpg"
faq:
  - question: "What's the difference between an SLM and an LLM?"
    answer: "An SLM is small enough to run on hardware you own or rent, such as a laptop or a single GPU machine. An LLM is far larger and runs in the vendor's data centre. In an SLM vs LLM comparison, SLMs suit narrow, repeated tasks; LLMs lead on open-ended reasoning and writing, and make fewer mistakes."
  - question: "Can small language models run offline?"
    answer: "Yes. Once you've downloaded a model with a tool such as Ollama or LM Studio, it runs without an internet connection, and your documents stay on that machine."
  - question: "Is private AI possible without the cloud?"
    answer: "Yes, for many tasks. A small model on your own laptop, server or GPU machine keeps prompts and documents there. The trade-offs are more mistakes than a large hosted model and the need for someone on your side to maintain it."
  - question: "Which small language models can run on a laptop?"
    answer: "Alibaba's Qwen3.5 small models (0.8B to 9B), Google's Gemma 4 E2B and E4B, and Microsoft's Phi-4-mini (3.8B). A laptop with 8-16 GB of memory can run the 4B-8B class once compressed."
  - question: "Does India's DPDP Act require a business to run its own AI?"
    answer: "No. The Act allows personal data to go abroad unless the government restricts a country, and no country has been restricted so far. The Act's core duties are scheduled to start on 13 May 2027 (what that means for your records). Sector rules can be stricter, so check with your legal adviser."
---
*Small language models can read your documents without them leaving the building. Here's when that's enough, and when the work needs a larger model.*

Every contract your team pastes into ChatGPT goes to a vendor's servers. Large language models (LLMs), the kind behind ChatGPT, Gemini and Claude, are hosted by the vendor and used over the internet. For a lot of everyday work, small language models (SLMs) running on an office laptop could read those documents instead.

An SLM is small enough to run on hardware your business owns or rents. The practical SLM vs LLM question is which kind your task needs.

![A laptop running a small language model offline, next to a stack of contracts](/images/blog/small-language-models.jpg)

## Why this matters now

Alibaba, Google and Microsoft each ship small models alongside their flagships: Qwen3.5, Gemma 4 and Phi-4-mini. The Gemma 4 and Phi-4-mini licences allow commercial use.

So the question for a business shifts. "Which AI vendor do we trust with our documents?" becomes "which tasks can stay on our own machines?"

## SLM vs LLM: the differences that matter

Parameters are a rough measure of a model's size. "4B" means about 4 billion. Alibaba's Qwen3.5 family shows the spread: 9 models, from 0.8B to 397B, all from the same maker.

| | Small language model | Large language model |
|---|---|---|
| Where it runs | A laptop, an office server or a single GPU machine | The vendor's data centre |
| Your documents | Stay on your machine | Go to the vendor |
| Internet | Not needed once downloaded | Needed for every request |
| Best at | Narrow, repeated tasks: sorting, pulling out fields, checking text against a fixed list | Open-ended reasoning and writing |
| Mistakes | More of them | Fewer |

Fitting a model on a laptop comes with a trade-off. Small models are usually compressed ("quantised", often to 4-bit) to fit in memory, with some loss of quality. That's another reason to test a small model on your own task before relying on it.

The boundary between "small" and "large" isn't fixed. Some sources draw it at 7B parameters; others call a model small if it runs on ordinary hardware. For an owner, the useful test is where the model runs and who controls that machine.

## Small language models you can run on a laptop

- **Qwen3.5 (Alibaba):** the small models come in 0.8B, 2B, 4B and 9B, released on 2 Mar 2026. Artificial Analysis ranks the 9B and 4B as the strongest models under 10B on its Intelligence Index. It also reports high hallucination rates for both on its AA-Omniscience test. The 4B needs about 8 GB of memory before compression.
- **Gemma 4 (Google):** the E2B and E4B models are built for phones, laptops and other edge devices. The Apache 2.0 licence lets a business use them commercially.
- **Phi-4-mini (Microsoft):** 3.8B parameters, a 128K-token context (it can take in a long document at once) and an MIT licence.

Ollama and LM Studio are common free tools for running these models on a laptop. A laptop with 8-16 GB of memory can run the 4B-8B class once compressed.

## Can a small model run offline?

Yes. Once downloaded, a small model runs without an internet connection. Your prompts and documents stay on that machine. That's what most people mean by offline AI or private AI.

The machine still needs the same care as any other that holds sensitive files: who can log in, where the files are kept, and who updates the software.

## A business example: checking supplier contracts

"Small" covers a range, from a laptop to a single GPU machine your business controls. Our [AI contract review](/blog/ai-contract-review/) work sits at that larger end.

A global energy and automation company checks every supplier contract against 3 policy documents holding 133 obligations. A single supplier contract can run to nearly 200 clauses.

The system we built checks each clause against each obligation and suggests a verdict. That output is a draft for a reviewer, who keeps the final call.

The company runs an open model itself: bigger than a laptop model, much smaller than ChatGPT's. It runs on a dedicated virtual machine with a GPU that the company contracts. Only the company's security team can see the contracts and findings.

The task suits a model of that size. It's narrow, checking 1 clause against 1 obligation at a time. It repeats, and the documents are sensitive.

The same contract gives the same findings on every run, and a contract now takes minutes.

## Where small models are useful

- Checking documents against your own list: contract clauses against a policy, invoices against a purchase order.
- Pulling fields out of documents, such as dates, amounts and party names.
- Sorting text into fixed groups, such as support emails by topic.
- Any of the above when the documents shouldn't leave your building.

## Where they fall short

- **Mistakes:** small models make more of them than large ones, and some report high hallucination rates. Keep a person checking the output, at least until you've measured it on your own work.
- **Open-ended work:** large models still lead at tasks such as drafting a strategy note or reasoning through a new problem.
- **Upkeep:** someone has to set the model up, update it and watch it.
- **Cost:** a Carnegie Mellon study finds that running models on your own machines pays off at high, steady volume (it cites 50M+ tokens a month, where a token is roughly a piece of a word) or under strict data residency rules. Below that, hosted APIs are usually cheaper.

## What to consider before you choose

- **How sensitive is the data?** Contracts, ledgers and call recordings are usual candidates for keeping in-house.
- **How narrow is the task?** The narrower and more repeated it is, the better a small model fits.
- **How much volume?** Low volume usually favours a hosted model on cost alone.
- **Who'll run it?** A small model needs an owner inside the team or a partner outside it.
- **What do the rules say?** India's DPDP Act doesn't require a business to run its own AI. Sector rules can be stricter: the RBI requires payment data to be stored in India.

## A takeaway for us all

Small language models change the first question about AI from "which vendor do we trust?" to "which tasks can stay in-house?". For narrow, repeated work on sensitive documents, a small model you run yourself can be enough, once you've tested it on your own task. For open-ended work at low volume, a hosted LLM is usually the better buy.

## Here's what you can do

- List the documents your team would never paste into ChatGPT.
- Pick 1 narrow, repeated task that uses them, such as checking contracts against your own checklist.
- Install Ollama or LM Studio on a 16 GB laptop, download a 4B model and try that task offline. Start with documents that aren't sensitive.
- Compare its answers with those of someone who knows the right ones. Count the mistakes before you trust it with more.
- Estimate your monthly volume. If it's well below 50M tokens, price a hosted model too.

If you'd like help with that test, we start with a free 1-week Discovery on your own data, then a paid 2-3 week proof of concept (PoC) against a target we agree up front. You own what we build.

## FAQ

**What's the difference between an SLM and an LLM?** An SLM is small enough to run on hardware you own or rent, such as a laptop or a single GPU machine. An LLM is far larger and runs in the vendor's data centre. In an SLM vs LLM comparison, SLMs suit narrow, repeated tasks; LLMs lead on open-ended reasoning and writing, and make fewer mistakes.

**Can small language models run offline?** Yes. Once you've downloaded a model with a tool such as Ollama or LM Studio, it runs without an internet connection, and your documents stay on that machine.

**Is private AI possible without the cloud?** Yes, for many tasks. A small model on your own laptop, server or GPU machine keeps prompts and documents there. The trade-offs are more mistakes than a large hosted model and the need for someone on your side to maintain it.

**Which small language models can run on a laptop?** Alibaba's Qwen3.5 small models (0.8B to 9B), Google's Gemma 4 E2B and E4B, and Microsoft's Phi-4-mini (3.8B). A laptop with 8-16 GB of memory can run the 4B-8B class once compressed.

**Does India's DPDP Act require a business to run its own AI?** No. The Act allows personal data to go abroad unless the government restricts a country, and no country has been restricted so far. The Act's core duties are scheduled to start on 13 May 2027 ([what that means for your records](/blog/dpdp-compliance-masked-reports/)). Sector rules can be stricter, so check with your legal adviser.

## References

1. Artificial Analysis, on the Qwen3.5 small models. <https://artificialanalysis.ai/articles/qwen3-5-small-models>
2. NYU Shanghai RITS, on the Qwen3.5 family and memory needs. <https://rits.shanghai.nyu.edu/ai/qwen-3-5-small-models-9b-parameters-that-beat-120b/>
3. Google, Gemma 4 model card. <https://ai.google.dev/gemma/docs/core/model_card_4>
4. Google blog, Gemma 4 launch. <https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/>
5. Microsoft, Phi-4-mini-instruct model card (Hugging Face). <https://huggingface.co/microsoft/Phi-4-mini-instruct>
6. Carnegie Mellon University, cost-benefit study of on-premise LLMs. arXiv:2509.18101 (v3, Nov 2025). <https://arxiv.org/abs/2509.18101>
7. Taxmann, cross-border data transfers under the DPDP Act. <https://www.taxmann.com/post/blog/cross-border-data-transfers-under-the-dpdp-act/>
8. DSCI, cross-border flow of data FAQ. <https://www.dsci.in/files/content/documents/2025/cross-border-flow-of-data.pdf>
