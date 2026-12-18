# Engineering skills

Five opt-in Codex skills for developers who want to practise making engineering decisions while working on real code. Each skill works independently. Start with the one that fits your task.

**[Read the usage guide](USAGE.md)** for example prompts, expected behaviour and a workflow for combining all five skills.

| Skill | What to expect |
| --- | --- |
| [`$debug-mentor`](debug-mentor/SKILL.md) | Test a hypothesis with one focused observation at a time. |
| [`$feature-mentor`](feature-mentor/SKILL.md) | Clarify requirements and choose a small behaviour to build and verify. |
| [`$test-mentor`](test-mentor/SKILL.md) | Pick the right test boundary and practise writing the first assertion. |
| [`$code-review`](code-review/SKILL.md) | Get prioritised findings with concrete triggers, consequences and verification gaps. |
| [`$explain-concept`](explain-concept/SKILL.md) | Trace unfamiliar code with small examples and actual values. |

## Get started

Check `/skills` in the environment where you use Codex. Skip skills that are already available there. Clone or download this project to a stable folder outside your application. Review the instructions and link script before using them.

From the project root, run the following with Node.js 18 or newer to link all five skills for the current user.

```sh
node link-skills.cjs
```

To install only selected skills, pass their folder names. If you already have Debug Mentor, for example, use the following command for the other four.

```sh
node link-skills.cjs feature-mentor test-mentor code-review explain-concept
```

The script uses built-in Node.js modules. It creates directory links in the current user's `.agents/skills` folder, using junctions on Windows and symbolic links on Linux, WSL and macOS. Existing paths are left untouched. Run the script separately in each environment where needed. Keep the checkout in place and review updates before pulling them. To uninstall a linked skill, remove only its link from the user skills directory after confirming the link target.

You can also copy an individual skill folder into `~/.agents/skills/` manually. Copied files must be updated manually. See the [Codex skills guide](https://learn.chatgpt.com/docs/build-skills) for discovery and invocation.

## Try a skill

Type `$` in Codex to select a skill and describe your task. Each skill explicitly disables implicit invocation in its `agents/openai.yaml`.

```text
$debug-mentor After deleting a row, the total only changes after refresh. I suspect stale UI state.
$feature-mentor I want users to duplicate last week's schedule. What decisions do we need to make?
$test-mentor Help me test what happens when the second write in a transaction fails.
$code-review Review my uncommitted changes for regressions. Start with the biggest risk.
$explain-concept In Assert.Single(numbers, n => n > 3), what does each part return?
```

The mentors work one step at a time. Ask for a stronger hint or a worked example whenever needed. Code Review reports findings directly. Explain Concept answers the question directly. The coaching instructions keep edits opt-in. They are guidance for the assistant, not a security boundary. Keep your project's permissions and safeguards in place.

## Check your setup

Invoke one skill in a new conversation. Ask Debug Mentor for the next check on a reproducible bug and confirm it waits for your observation before suggesting a fix. Inspect your working tree to confirm it made no edits. For an ordinary task, leave the skill out of your prompt.
