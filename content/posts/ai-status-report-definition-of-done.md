+++
date = '2026-12-25'
draft = false
title = 'Your AI status report is only as good as your definition of done'
description = 'AI can count and summarize. It cannot fix teams that mean different things by "done".'
topic = 'delivery'
stages = ['build', 'launch']
readers = 'Project and program managers'
featured = true
short = [
  ['The problem', 'A report can be green because teams use "completed" for work that nobody has checked. AI makes that report faster and more convincing, but no more accurate.'],
  ['What to do', 'Report three numbers in place of one: handed off, verified and accepted. Let AI count and draft. Keep the overall color with a person.'],
  ['What to ask', 'How much of the work marked "completed" has the business accepted, and where is the evidence?'],
]
+++

Every Friday, the dashboard showed green. It summarized dozens of completed tasks and steady progress, and nobody questioned the color because the data backed it up.

Only at the final review did everyone realize what "completed" meant. It meant "handed off". It did not mean "verified". The report went from green to red in a single meeting.

Nobody had reported anything false. Each update was true by the standard of the person who wrote it. The report added up answers to different questions and gave the total one color.

## AI repeats the mistake faster

In a 2025 survey by the Association for Project Management, [70% of 1,000 project professionals](https://www.apm.org.uk/news/ai-use-in-project-management-nearly-doubles-in-just-two-years-apm-survey-finds/) said their organization uses AI. Two years earlier it was 36%. Status reporting is an obvious place to use it, because collecting updates is slow and dull.

Now put AI on that Friday report. It reads every ticket, finds dozens marked "completed" and writes a clear, confident paragraph about steady progress. The paragraph is easier to believe than the dashboard was, and just as wrong.

This has already happened to others. One senior project manager [describes](https://stackoverflow.blog/2026/12/07/ai-won-t-replace-project-managers-but-it-is-reshaping-how-work-gets-done/) a first attempt at automated status reporting that failed. One team marked a ticket done when the code was merged, another when it passed testing, and another only when it was live. The author's verdict was that the AI "merely exposed" a lack of discipline that was already there.

## Split "done" into three words

Agile teams have a name for the fix. A [definition of done](https://www.scrum.org/resources/what-definition-done) is a formal description of the state a piece of work must reach. Many teams have one. A program needs one that holds across teams, vendors and workstreams, because the program report adds them all together.

Three states cover most of it:

| State | What it means | Who can say so | Evidence |
| --- | --- | --- | --- |
| Handed off | The team has finished its part and passed it on | The team that did the work | A link to the item and the name of the receiver |
| Verified | Someone else has checked it against the agreed criteria | The tester or reviewer | A test result or review record |
| Accepted | The business owner agrees that it does what was needed | The named owner | A dated approval |

Take a customer data migration. When the load finishes, it is handed off. When the record counts and sample checks match the source, it is verified. When the sales operations lead agrees that the team can work from the new records, it is accepted. A report that says "migration completed" could mean any of the three, and the risk left in each is very different.

{{< risk-left >}}

## Decide what AI may write

Once the words are fixed, AI becomes useful. Give it the gathering and keep the judgment.

| Part of the report | AI | You |
| --- | --- | --- |
| Counting items in each state | Does it | Spot-check a few |
| Finding items with no evidence | Does it | Chase the owners |
| Summarizing what changed this week | Drafts it | Correct it |
| Overall color | Stays out of it | Decide, and give the reason |
| Decisions needed from the sponsor | Suggests | Choose, and ask |

The color stays with you because it is a promise. It tells the sponsor whether to worry. That depends on things no ticket records, such as what was agreed in a corridor or which supplier has gone quiet.

An instruction like this one makes the tool work to your definitions:

> Count the items in each state: handed off, verified, accepted. Do not use the words "completed" or "done". List every item marked verified or accepted that has no evidence link. Do not suggest an overall status.

The third sentence matters most. It turns the tool from something that reassures you into something that shows you where to look.

## Try it on last week's report

1. Take last week's report and underline every "completed", "done" and "finished".
2. For each one, ask the owner which state they meant: handed off, verified or accepted.
3. Rewrite the summary with the three numbers in place of one.
4. Look at the color again. Would you still choose it?

If the color holds, you have a report you can defend. If it doesn't, you have found out on an ordinary Friday, with time to act, and not at the final review.
