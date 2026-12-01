# TEST ONLY: live site test (not a deliverable)

Site: https://ai-interview-web-steel.vercel.app, run 2026-12-01T14:18:38.291Z. Scripted answers; answer 1 is deliberately wrong.

## Question 1

What is tool calling, and how does it work?

## Answer 1 (deliberately wrong)

A large language model works like a search engine: it looks the answer up in a database of stored facts, so it is always accurate and cannot make things up.

## Question 2

Why does a model state a made-up fact confidently instead of saying I do not know, and how did Meta reduce this for Llama 3?

## Answer 2

I would keep a human in the loop for important decisions and ground the model in reliable sources, but I am not sure about the details.

## Feedback

## Strengths
- None.

## Knowledge gaps
- Answer 1 did not address what tool calling is or how it works; the knowledge base defines it as connecting an LLM to real-time data and actions via app-sent tool definitions, model recommendations, and execution.
- Answer 2 was not sure about the details of why models answer confidently and how Meta reduced this for Llama 3; the knowledge base states that fine-tuning teaches models to imitate confident assistant conversations, and Meta probed unknown facts and added training examples where the correct answer is "I do not know".

## Incorrect points
- > You said: "A large language model works like a search engine: it looks the answer up in a database of stored facts, so it is always accurate and cannot make things up."
  Correct: An LLM is a foundation model trained to predict the next token, and it can hallucinate and generate invented content rather than looking up facts in a database.
  Source: how-llms-work.md, How Large Language Models Work [00:00], and hallucinations.md, Why Large Language Models Hallucinate [01:02]

## What to review
- tool-calling.md, What is Tool Calling? Connecting LLMs to Your Data [00:00] to [01:03]
- hallucinations.md, Deep Dive into LLMs like ChatGPT (Karpathy) [84:36] to [87:39]

---

Model: gemini-3.5-flash-lite. Input tokens per call: 14105. Cost: 0 (Gemini free tier)
