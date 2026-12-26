+++
title = 'dbt'
description = "A tool that turns raw tables into useful ones, with the logic written down, tested and versioned."
layer = 'tool'
weight = 10
source = ["dbt's own introduction", 'https://docs.getdbt.com/docs/introduction']
hear = [
  ['The model is failing', "A dbt model is a query that builds a table or view. It's not an AI model."],
  ['It passed the tests', 'The data met the rules someone wrote. Ask which rules those are.'],
  ["It's in a pull request", "The change is written, but a colleague hasn't approved it yet."],
]
ask = [
  'Which business rules are tested, and who agreed them?',
  'What happens to the report when a test fails?',
  'Who can approve a change to this model?',
]
+++

Raw data is rarely ready to use. Someone has to clean it, join it and apply the business rules. dbt is where many teams write those steps down.

An engineer writes a query for each table they want. dbt works out the order, builds the tables inside your data warehouse, and runs checks on the results. It works alongside the tools that bring the data in.

## Why it matters to your plan

The business rules live in dbt, so a rule nobody has agreed becomes a blocked task. When an estimate for "transformation" looks high, the delay is often in the decisions, not the code.
