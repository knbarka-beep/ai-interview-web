# TEST ONLY: live site test (not a deliverable)

Site: https://ai-interview-web-steel.vercel.app, run 2026-12-01T14:40:46.725Z. Scripted answers; answer 1 is deliberately wrong.

## Question 1

Why do many AI agents that work successfully in a demonstration fall short when deployed into production?

## Answer 1 (deliberately wrong)

A large language model works like a search engine: it looks the answer up in a database of stored facts, so it is always accurate and cannot make things up.

## Question 2

Why does an LLM state a made-up fact confidently instead of saying I do not know, and how did Meta address this in Llama 3?

## Answer 2

I would keep a human in the loop for important decisions and ground the model in reliable sources, but I am not sure about the details.

## Feedback

## Strengths
None.

## Knowledge gaps
- Answer 1 did not address why AI agents fall short in production. The knowledge base states that demos fall short because real-world problems span multiple systems, involve policies, approvals and rules, have to fit existing workflows, and need a human in the loop.
- Answer 2 is vague and hedged ("I am not sure about the details"). The knowledge base states that during fine-tuning, models imitate training conversations where the assistant always answers confidently, so they imitate the format of an answer even when they do not know. Meta probed which facts the model did not know and added training examples where the correct answer is "I don't know".

## Incorrect points
- You said: "> You said: A large language model works like a search engine: it looks the answer up in a database of stored facts, so it is always accurate and cannot make things up."
  Correct: A large language model is a foundation model trained to predict the next token. It does not look up facts in a database, and it can hallucinate and make things up.
  Source: How Large Language Models Work, [00:00] to [04:13]; Why Large Language Models Hallucinate, [01:02] to [03:11]

## What to review
- Business business-workflows.md, Building AI Agents for Real-World Problems & Workflows, [00:00] to [01:06]
- Hai-agents.md, Deep Dive into LLMs like ChatGPT (Karpathy), [84:36] to [87:39]
- How LLMs how-llms-work.md, How Large Language Models Work, [00:00] to [04:13]

---

Model: gemini-3.5-flash-lite. Input tokens per call: 14148. Cost: 0 (Gemini free tier)
