+++
date = '2026-12-27T00:30:00+05:30'
draft = false
title = 'A PM ontology you can start in a spreadsheet'
description = 'Six words, five links and a free template, so every report means the same thing.'
topic = 'ontology'
stages = ['plan', 'build', 'launch']
readers = 'Project and program managers'
short = [
  ['The problem', 'Teams use the same words, such as "risk" and "milestone", for different things. The program report adds them up anyway, so its totals mislead.'],
  ['What to do', 'Agree on six words and link them in a spreadsheet, so you can see which benefit is waiting for which decision.'],
  ['What to ask', 'Which decision is holding up the most milestones, and who has to make it?'],
]
+++

Picture a steering meeting. Two teams have each reported three risks, so the program report says six.

The sponsor asks how many need action today. One team uses "risk" for things that might go wrong. The other uses it for things that already have. Three of the six are problems happening now, and the report gave no sign of it.

The arithmetic was right. The word was the problem.

My last article was about [what "done" means](/posts/ai-status-report-definition-of-done/). The same thing happens to risk, milestone, owner and most of the other words a program runs on. The fix has an intimidating name and a simple first version.

## What an ontology is, in plain words

An ontology is a list of the things you deal with, what each one means, and how they connect. That's all you need to start.

Data teams are already using the idea for business data. In December 2026, [McKinsey](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/tech-forward/how-to-build-business-meaning-so-ai-agents-act) argued that AI agents struggle to scale when teams define the same concept differently, and gave "active customer" as an example. It also said the business should own the ontology, "because only the business can say what its concepts mean".

Replace "business" with "program" and the job lands on your desk. Only the people running a program can say what its milestones and risks mean.

People have tried this for project management before. A [2015 example](https://neo4j.com/blog/cypher-and-gql/pmbok-standard-graph-database/) mapped the processes in the PMBOK standard and how they feed each other. That describes the method. What a live program needs is a map of its own facts.

## Start with six words

| Word | What it means here | What it is not |
| --- | --- | --- |
| Milestone | A result that a named person accepts by a date | An activity finishing |
| Risk | Something that might happen and would matter | A problem you already have |
| Decision | A choice that one named person must make by a date | A topic for discussion |
| Dependency | Something you need from outside the team by a date | A task inside your own plan |
| Owner | One named person who answers for the item | A team, a vendor or "the business" |
| Benefit | A change in the business that someone can measure | A feature going live |

Your wording may differ, and that's fine. What matters is that every team uses the same wording. The third column does most of the work, because it settles the arguments before they reach a report.

## Connect them with five links

Definitions make reports agree. Links make them useful.

1. A decision **unblocks** a dependency.
2. A dependency **holds up** a milestone.
3. A risk **threatens** a milestone.
4. A milestone **leads to** a benefit.
5. An owner **answers for** every one of them.

Here is a small invented example. A sales team needs clean customer records. Someone must decide which address wins when two systems disagree. That decision unblocks the cleaned customer file. The file holds up the milestone, which is sales operations accepting the new records. The milestone leads to fewer returned orders.

On a normal report, the decision about addresses looks like a small technical item. Follow the links and you can see that a business benefit is waiting for it.

## Put it in a spreadsheet

You need one row for each item and these columns: ID, type, name, owner, date, link and linked item. Each row points to the next item in the chain.

| ID | Type | Name | Owner | Link | Linked item |
| --- | --- | --- | --- | --- | --- |
| D1 | Decision | Choose which address wins | Head of sales operations | unblocks | X1 |
| X1 | Dependency | Cleaned customer file | Customer data lead | holds up | M1 |
| R1 | Risk | The reviewer may be away in acceptance week | Program manager | threatens | M1 |
| M1 | Milestone | Sales operations accepts the new records | Head of sales operations | leads to | B1 |
| B1 | Benefit | Fewer returned orders | Sales director | | |

Use people's names in your own copy. I've used job titles here, and left out the dates to save space.

I've made a [template you can download](/downloads/program-ontology-template.xlsx) (Excel) with these definitions, this example and a check on each row. It flags an item with no owner, a link that goes nowhere, and a link that makes no sense, such as a risk that "unblocks" something.

## Ask it better questions

With the links in place, you can ask questions that a normal status report can't answer:

- Which decision is holding up the most milestones?
- Which milestones are threatened by a risk that has no owner?
- Which milestones lead to no benefit, and why are we doing them?

On a small program, you can answer these by filtering the sheet and following the links. You can also give the sheet to an AI tool, along with the definitions. It then works from your meanings and has less to guess. Ask it to quote the IDs behind every answer so that you can check them.

## Know when to stop

A spreadsheet has limits. It won't cope well with thousands of items, several people editing at once or live feeds from other tools. If you reach that point, you'll have agreed definitions to take with you, and those are the hard part.

Resist adding a seventh word in the first month. Every new word is one more thing for people to agree on.

## Try it this week

1. Ask two teams to write down what they mean by "risk". Don't let them compare first.
2. Agree on the six definitions in one short meeting.
3. Enter one milestone and everything connected to it.
4. Look for the gaps: a missing owner, a decision with no date, a milestone that leads nowhere.

Those gaps are your agenda for the next review.
