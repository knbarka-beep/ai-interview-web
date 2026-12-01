// Live test: one short scripted interview against the deployed site.
// Usage: node tests/run-live.mjs https://your-site.vercel.app
import { writeFileSync } from "node:fs";

const base = process.argv[2];
if (!base) throw new Error("Pass the site URL");
const post = async (body) => {
  const r = await fetch(`${base}/api/chat`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await r.json();
  if (!r.ok) throw new Error(`${r.status} ${data.error}`);
  return data;
};
const cost = () => 0; // Gemini free tier

// Answer 1 is deliberately wrong; on-topic where the question's keywords allow it.
const wrongFor = (q) => {
  const t = q.toLowerCase();
  if (t.includes("tool call") || t.includes("tool-call")) return "Tool calling means the model runs the tools itself directly on the company's servers, without the application being involved.";
  if (t.includes("transformer") || t.includes("attention")) return "A transformer reads the text one word at a time from left to right, and attention means it only looks at the previous word.";
  if (t.includes("mcp") || t.includes("model context protocol")) return "MCP is a new kind of language model that replaces APIs, so once a company uses MCP it no longer needs any APIs.";
  if (t.includes("embedding") || t.includes("vector")) return "An embedding is a compressed copy of the document, so the vector database stores the original text and searches it word by word.";
  if (t.includes("token") || t.includes("context window")) return "Tokens are just the words of the text, so a 128,000 token context window holds exactly 128,000 words.";
  if (t.includes("rag") || t.includes("retriev")) return "RAG means retraining the model on your company's documents so it memorises them.";
  if (t.includes("hallucinat")) return "A hallucination is when the model refuses to answer because it is unsure.";
  if (t.includes("deterministic") || t.includes("probabilistic")) return "An LLM agent is deterministic: the same request always gives exactly the same answer.";
  return "A large language model works like a search engine: it looks the answer up in a database of stored facts, so it is always accurate and cannot make things up.";
};
const A2 = "I would keep a human in the loop for important decisions and ground the model in reliable sources, but I am not sure about the details.";

let total = 0;
const r1 = await post({ history: [] });
total += cost(r1.usage);
console.log("Q1 usage", r1.usage);
const r2 = await post({ history: [r1.text, wrongFor(r1.text)], interviewId: r1.interviewId, sig: r1.sig });
total += cost(r2.usage);
console.log("Q2 usage", r2.usage);
const r3 = await post({ history: [r1.text, wrongFor(r1.text), r2.text, A2], interviewId: r2.interviewId, sig: r2.sig });
total += cost(r3.usage);
console.log("Feedback usage", r3.usage);
console.log(`cost USD ${total.toFixed(6)}`);

writeFileSync(
  "tests/TEST_live.md",
  `# TEST ONLY: live site test (not a deliverable)\n\nSite: ${base}, run ${new Date().toISOString()}. Scripted answers; answer 1 is deliberately wrong.\n\n## Question 1\n\n${r1.text}\n\n## Answer 1 (deliberately wrong)\n\n${wrongFor(r1.text)}\n\n## Question 2\n\n${r2.text}\n\n## Answer 2\n\n${A2}\n\n## Feedback\n\n${r3.text}\n\n---\n\nModel: ${r1.model}. Input tokens per call: ${r1.usage.input_tokens}. Cost: 0 (Gemini free tier)\n`
);
console.log("saved tests/TEST_live.md");
