# Usage Guide

These skills are designed for developers who want to use AI-assisted development while strengthening their independent software engineering abilities.

Each skill can be invoked independently, allowing developers to choose the assistance they need at any stage of development.

## 1. Available Skills

| Skill | Purpose | When to use |
|---|---|---|
| [`$debug-mentor`](#3-debug-mentor) | Guided debugging | Investigating unexpected behaviour |
| [`$feature-mentor`](#4-feature-mentor) | Feature development mentorship | Designing or implementing a feature |
| [`$test-mentor`](#5-test-mentor) | Testing mentorship | Designing and writing tests |
| [`$code-review`](#6-code-review) | Independent code review | Reviewing completed changes |
| [`$explain-concept`](#7-explain-concept) | Technical education | Encountering unfamiliar concepts |

## 2. How to invoke a skill

If you haven’t installed the skills yet, follow the [setup instructions](README.md#get-started).

Type `$` in Codex, select the desired skill and describe your task.

```text
$skill-name

Describe your problem, requirements or question.
Include any relevant observations or initial ideas.
```

Providing an initial hypothesis or proposed solution is encouraged but optional.

All five skills require explicit invocation, allowing ordinary AI-assisted development to continue without automatically activating a specialised workflow.

---

## 3. Debug Mentor

**Command** `$debug-mentor`

### Purpose

Develop systematic debugging, root cause analysis and independent problem-solving abilities through guided investigation.

### When to use

- Investigating application bugs.
- Identifying unexpected behaviour.
- Understanding execution flow.
- Investigating failing tests.
- Diagnosing frontend and backend inconsistencies.

### Example usage

**With an initial hypothesis**

```text
$debug-mentor

When I delete a shift, the estimated total pay
doesn't update until I refresh the page.

I suspect the frontend state is not being
updated correctly.

Help me investigate the root cause.
```

**Without an initial hypothesis**

```text
$debug-mentor

My API occasionally returns a 500 error when
multiple requests are submitted simultaneously.

I don't know where to start investigating.
```

### Expected behaviour

1. Establish expected and actual behaviour.
2. Inspect the relevant code and execution paths.
3. Encourage you to formulate hypotheses.
4. Challenge unsupported assumptions.
5. Guide you through targeted debugging experiments.
6. Evaluate evidence with you.
7. Help establish the root cause.
8. Review your proposed solution.
9. Guide regression testing.

The agent provides one focused investigation step at a time and allows you to discover the solution independently.

---

## 4. Feature Mentor

**Command** `$feature-mentor`

### Purpose

Develop requirements analysis, software design, architectural reasoning and independent implementation abilities.

### When to use

- Implementing new features.
- Improving existing functionality.
- Evaluating alternative implementations.
- Making architectural decisions.
- Breaking complex requirements into manageable tasks.

### Example usage

**Implementing a new feature**

```text
$feature-mentor

I want to allow users to duplicate shifts from
their previous pay cycle into their current
pay cycle.

My initial idea is to retrieve the previous
shifts and adjust their dates.

Help me design and implement this feature.
I want to write the code myself.
```

**Improving an existing feature**

```text
$feature-mentor

I want to improve the existing search functionality
by introducing search suggestions.

Help me evaluate possible approaches, trade-offs
and implementation considerations.
```

### Expected behaviour

1. Clarify the problem and desired outcomes.
2. Inspect existing implementations.
3. Identify ambiguous requirements.
4. Help establish acceptance criteria.
5. Evaluate architectural decisions and trade-offs.
6. Identify relevant edge cases and failure scenarios.
7. Break larger features into independently verifiable changes.
8. Guide incremental implementation.
9. Review your implementation against the agreed requirements.

The developer remains responsible for consequential design decisions and implementation unless assistance is explicitly requested.

---

## 5. Test Mentor

**Command** `$test-mentor`

### Purpose

Develop the ability to independently design, write and evaluate meaningful automated tests.

### When to use

- Writing unit tests.
- Writing integration tests.
- Designing regression tests.
- Identifying edge cases.
- Understanding testing infrastructure.
- Evaluating whether a test proves the intended behaviour.

### Example usage

**Writing a unit test**

```text
$test-mentor

I want to write unit tests for a pay calculation
service that applies different rates on weekends.

Help me identify test scenarios and guide me
through writing the first test myself.
```

**Writing an integration test**

```text
$test-mentor

I want to verify that a database transaction
rolls back when saving a daily pay summary fails.

I am unfamiliar with integration test fixtures
and interceptors.

Guide me through designing and writing this test.
```

**Reviewing an existing test**

```text
$test-mentor

Review this test and help me understand whether
it actually proves the behaviour I intended.

Identify potential false positives and missing
assertions.
```

### Expected behaviour

1. Identify the behaviour being tested.
2. Help select an appropriate testing level.
3. Establish inputs, actions and expected outcomes.
4. Guide you through Arrange, Act and Assert.
5. Explain unfamiliar testing infrastructure when needed.
6. Encourage independent test implementation.
7. Identify false positives and test reliability issues.
8. Explain what the completed test proves and its limitations.

---

## 6. Code Review

**Command** `$code-review`

### Purpose

Provide an independent, evidence-based assessment of implementation quality, correctness and potential regressions.

### When to use

- Before committing changes.
- Before creating a pull request.
- After implementing a feature.
- After resolving a bug.
- After AI-generated implementation.
- Reviewing an existing method or code path.

### Example usage

**Review uncommitted changes**

```text
$code-review

Review my uncommitted changes.

Focus on correctness, regressions, data integrity
and missing test coverage.
```

**Review a specific implementation**

```text
$code-review

Review the SaveShiftsAsync implementation.

Pay particular attention to transaction boundaries,
concurrency, ownership validation and failure handling.
```

**Review against requirements**

```text
$code-review

Review my implementation against the acceptance
criteria defined in the feature specification.

Identify missing requirements and potential
regressions.
```

### Expected behaviour

The agent will inspect the relevant implementation and report actionable findings in order of impact.

Areas of investigation include functional correctness, business rule violations, security and authorisation, data integrity, concurrency, transaction handling, error handling, performance concerns, regression risks and testing gaps.

### Example review output

```text
Severity: High

Issue:
Daily pay summary remains incorrect when a shift
is moved to another work date.

Location:
ShiftService.cs — SaveShiftsAsync

Scenario:
A user moves a shift from Monday to Tuesday.

Consequence:
Tuesday's summary is recalculated, but Monday's
summary still includes the moved shift.

Recommendation:
Include both previous and new work dates in the
summary recalculation.

Suggested regression test:
Verify both daily summaries after moving a shift.
```

*This is an illustrative finding.*

The agent reports findings directly and performs the review without modifying files.

---

## 7. Explain Concept

**Command** `$explain-concept`

### Purpose

Develop a deeper understanding of software engineering concepts, programming language syntax and implementation details.

### When to use

- Encountering unfamiliar terminology.
- Understanding unfamiliar programming syntax.
- Learning architectural and design patterns.
- Understanding framework behaviour.
- Tracing application execution.
- Understanding AI-generated code.

### Example usage

**Learning a concept**

```text
$explain-concept

Explain optimistic concurrency.

Start with the fundamentals, use a simple example
and connect it to our current EF Core implementation.
```

**Understanding code**

```text
$explain-concept

Explain the following expression:

Assert.Single(numbers, n => n > 3);

Use actual example values and explain what each
part receives and returns.
```

**Understanding testing infrastructure**

```text
$explain-concept

Explain how WebApplicationFactory and test fixtures
work together in our integration tests.

Show me the execution flow and object lifetimes.
```

### Expected behaviour

Depending on the question, the agent will take the following steps.

1. Explain the concept in plain language.
2. Identify the problem it solves.
3. Introduce necessary prerequisite knowledge.
4. Demonstrate a simplified example.
5. Trace execution using concrete values.
6. Connect the concept to the actual codebase.
7. Explain common misunderstandings and practical implications.
8. Offer an optional exercise to reinforce understanding.

---

## 8. Progressive Assistance

The mentoring skills support different levels of assistance. Developers can request more or less guidance throughout a session.

| Level | Assistance | Example request |
|---|---|---|
| 1 | Investigative questions | Ask me questions to guide my thinking. |
| 2 | General hints | Give me a small hint. |
| 3 | Specific guidance | Show me where I should investigate. |
| 4 | Conceptual explanation | Explain the underlying concept. |
| 5 | Pseudocode | Show me the logical steps. |
| 6 | Partial implementation | Give me a skeleton to complete. |
| 7 | Complete solution | Show me the complete solution. |

These levels are flexible. Developers can request any level of assistance without completing the preceding levels.

Showing a solution in chat and applying changes to the codebase are separate actions.

### Useful follow-up prompts

```text
Give me a hint without revealing the solution.
```

```text
Challenge my proposed approach.
```

```text
Explain why my assumption is incorrect.
```

```text
Show me a simplified example using actual data.
```

```text
Give me pseudocode so I can implement it myself.
```

```text
Review my implementation before we continue.
```

```text
Switch to normal development mode and implement
the agreed solution.
```

---

## 9. Recommended Development Workflow

```mermaid
flowchart TD
    A[Engineering Task] --> B{Task Type}
    B -->|Bug| C[Debug Mentor]
    B -->|Feature| D[Feature Mentor]
    C --> E[Independent Implementation]
    D --> E
    E --> F{Unfamiliar Concept?}
    F -->|Yes| G[Explain Concept]
    G --> E
    F -->|No| H[Test Mentor]
    H --> I[Write and Run Tests]
    I --> J[Code Review]
    J --> K{Issues Found?}
    K -->|Yes| L[Address Feedback]
    L --> I
    K -->|No| M[Final Verification]
    M --> N[Commit Changes]
```

This workflow is a recommendation. Skills can be used independently, reordered or revisited depending on the task. Testing can also begin before implementation.

## 10. Collaboration Modes

### Mentoring mode

Suitable when developing independent engineering abilities.

- Investigate problems independently.
- Form and evaluate hypotheses.
- Make informed design decisions.
- Write your own implementation.
- Receive progressive assistance.
- Understand and explain your solution.

### Normal development mode

Suitable when prioritising delivery or delegating well-understood work.

- Automate repetitive development tasks.
- Delegate implementation.
- Generate boilerplate.
- Perform refactoring.
- Generate and execute tests.

Developers can switch between these modes according to their objectives.

## 11. Recommended Learning Practice

After completing an engineering task, try to answer the following questions independently.

- What problem was I solving?
- What caused the problem or motivated the feature?
- How does my implementation work?
- Why did I choose this approach?
- What alternatives did I consider?
- What edge cases did I account for?
- How did I verify correctness?
- What could I improve next time?

The objective is to become increasingly capable of independently designing, implementing, debugging and explaining software while benefiting from AI assistance.
