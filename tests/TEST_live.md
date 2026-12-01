# TEST ONLY: live site test (not a deliverable)

Site: https://ai-interview-web-steel.vercel.app, run 2026-12-01T13:52:45.098Z. Scripted answers; answer 1 is deliberately wrong.

## Question 1

What is a transformer model, and what role does the attention mechanism play in it?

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
- Answer 1 did not address what a transformer model is or the role of the attention mechanism. The course states that a transformer is a deep learning architecture that transforms one sequence into another, with attention as its key mechanism to work out how each token relates to the others.
- Answer 2 did not explain why models answer confidently, nor how Meta reduced this in Llama 3. The course states that during fine-tuning, models imitate training conversations where the assistant always answers confidently, and Meta probed unknown facts and added training examples where the correct answer is "I don't know".

## Incorrect points
- None.

## What to review
- how-llms-work.md, What are Transformers?, [01:03] to [04:04]
- hallucinations.md, Deep Dive into LLMs like ChatGPT (Karpathy), [84:36] to [87:39]

---

Model: gemini-3.5-flash-lite. Input tokens per call: 14105. Cost: 0 (Gemini free tier)
