# TEST ONLY: live site test (not a deliverable)

Site: https://ai-interview-web-steel.vercel.app, run 2026-12-01T14:45:24.879Z. Scripted answers; answer 1 is deliberately wrong.

## Question 1

Can you explain what a vector database is, and how it differs from a standard SQL database?

## Answer 1 (deliberately wrong)

An embedding is a compressed copy of the document, so the vector database stores the original text and searches it word by word.

## Question 2

Name three use cases and three benefits of vector databases.

## Answer 2

I would keep a human in the loop for important decisions and ground the model in reliable sources, but I am not sure about the details.

## Feedback

## Strengths
None.

## Knowledge gaps
- Answer 1 did not fully explain what a vector database is or how it differs from a SQL database. The knowledge base states that a vector database stores data as vectors and searches by similarity of meaning, whereas a SQL database stores structured data in tables and matches exact values.
- Answer 2 did not address the use cases and benefits of vector databases. The knowledge base states that use cases include chatbots, image recognition, and recommendation engines, while benefits include flexibility, scalability, and speed.

## Incorrect points
- > You said: An embedding is a compressed copy of the document
  Correct: A word embedding represents a word as a numeric vector so that semantic relationships are preserved.
  Source: What are Word Embeddings?, [00:00]
- > You said: searches it word by word
  Correct: A vector database stores data as vectors so it can search by similarity of meaning rather than by exact matches.
  Source: What is a Vector Database?, [00:00] to [01:01]

## What to review
- Vector databases, What is a Vector Database?, [00:00] to [03:04]
- Embeddings, What are Word Embeddings?, [00:00] to [02:04]

---

Model: gemini-3.5-flash-lite. Input tokens per call: 14148. Cost: 0 (Gemini free tier)
