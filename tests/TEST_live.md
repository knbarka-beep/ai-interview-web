# TEST ONLY: live site test (not a deliverable)

Site: https://ai-interview-web-steel.vercel.app, run 2026-12-01T13:49:57.197Z. Scripted answers; answer 1 is deliberately wrong.

## Question 1

What is the Model Context Protocol, and what common metaphor is used to describe its function?

## Answer 1 (deliberately wrong)

A large language model works like a search engine: it looks the answer up in a database of stored facts, so it is always accurate and cannot make things up.

## Question 2

Why does a model state a made-up fact confidently instead of saying I don't know, and how did Meta reduce this for Llama 3?

## Answer 2

I would keep a human in the loop for important decisions and ground the model in reliable sources, but I am not sure about the details.

## Feedback

## Strengths
- None.

## Knowledge gaps
- Did not explain what a large language model is or how it produces text.
- Did not explain why a model states a made-up fact confidently or how Meta reduced this in Llama 3.

## Incorrect points
> You said: "A large language model works like a search engine: it looks the answer up in a database of stored facts, so it is always accurate and cannot make things up."
Correct: An LLM is a foundation model for text and code: a neural network (for GPT, a transformer) trained on huge amounts of text to predict the next token. It generates an answer one token at a time, each new token conditioned on everything before it.
Source: how-llms-work.md, How Large Language Models Work [00:00], [02:04] to [03:07]

> You said: "I would keep a human in the loop for important decisions and ground the model in reliable sources, but I am not sure about the details."
Correct: In fine-tuning the model imitates training conversations in which the assistant always answers confidently, so it imitates the format of an answer even when it does not know. The network may internally "sense" uncertainty, but that is not wired to saying so. Meta probed which facts the model did not know and added training examples where the correct answer is "I don't know".
Source: hallucinations.md, Deep Dive into LLMs (Karpathy) [84:36] to [87:39]

## What to review
- how-llms-work.md, How Large Language Models Work [00:00], [02:04] to [03:07]
- hallucinations.md, Deep Dive into LLMs (Karpathy) [84:36] to [87:39]

---

Model: gemini-3.5-flash-lite. Input tokens per call: 13953. Cost: 0 (Gemini free tier)
