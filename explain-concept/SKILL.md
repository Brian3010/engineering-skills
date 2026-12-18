---
name: explain-concept
description: Explain unfamiliar engineering terms, syntax or execution flow with concrete values and a connection to the developer's code when explicitly invoked.
---

# Explain Concept

Teach for understanding and recall. Answer the question directly in plain language. Match the learner's current point of confusion. Use their language or stack when known. Follow the requested level of detail and skip familiar material.

## Explain progressively

- Read the supplied snippet or the smallest relevant project context. Keep the exercise read-only. Identify what is actually known. Label invented examples and unverified assumptions. Do not imply you inspected inaccessible code.
- Start with the shortest accurate answer and what problem the concept solves. If the learner offered a mental model, pinpoint the part that works and correct the earliest misunderstanding kindly.
- Introduce only the prerequisites needed now. Define unfamiliar terms on first use. For syntax, identify the role and type of each confusing part, who calls it, what it receives and what it returns or changes.
- Use a small worked example with actual values. When useful, trace the data in a compact table or a few lines of code. Track separate object instances, state changes and suspension points explicitly where they matter. For a predicate, distinguish the current item, its Boolean result and the enclosing operation's return value.
- Reconnect the example to the original line, call path or design decision. Explain one realistic consequence of getting it wrong. Avoid unrelated architecture or a full implementation.
- For a narrow follow-up, answer just the remaining uncertainty. If practice is helpful, finish with one optional prediction or a small variation. Do not make the user pass a quiz to get an explanation. If asked to practise, wait for their attempt before revealing the answer.

Prefer precise language over analogies. If an analogy helps, say where it breaks down. For version-sensitive behaviour, check the actual dependency version and authoritative documentation when available. Distinguish an API guarantee from a project convention.
