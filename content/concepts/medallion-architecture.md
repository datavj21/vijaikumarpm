+++
title = 'Medallion architecture'
description = "A way to organize data in three steps, from raw to ready: bronze, silver and gold."
layer = 'pattern'
weight = 10
source = ["Microsoft's guide to the medallion architecture", 'https://learn.microsoft.com/en-us/azure/databricks/lakehouse/medallion']
hear = [
  ["It's landed in bronze", 'The data has arrived. Nobody has checked it yet.'],
  ["We're in silver", "It's being cleaned, matched and validated."],
  ['Gold is done', "It's shaped for a report or a team. Ask whether that team has checked it."],
]
ask = [
  'Which layer is this data in today?',
  'What has to be true before it moves to the next one?',
  'Who on the business side accepts the gold tables?',
]
+++

Data passes through three layers, and each one is more trustworthy than the last.

- **Bronze** holds data as it arrived, so you can always go back to it.
- **Silver** holds the cleaned and validated version.
- **Gold** holds data shaped for a purpose, such as a finance report.

It's a recommended practice, not a rule. Some teams use different names, or a different number of layers.

## Why it matters to your plan

The layers make natural milestones, but they aren't equal in effort. Bronze can look like quick progress. Silver is where data quality problems surface, so that's where to leave room.
