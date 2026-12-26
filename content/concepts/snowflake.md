+++
title = 'Snowflake'
description = "A managed cloud data platform. It keeps storage and computing power separate, so teams can run work side by side without slowing each other down."
layer = 'platform'
weight = 10
source = ["Snowflake's guide to virtual warehouses", 'https://docs.snowflake.com/en/user-guide/warehouses-overview']
hear = [
  ['Spin up a warehouse', "Turn on some computing power. In Snowflake, a warehouse runs the work. It doesn't store the data."],
  ["We're burning credits", 'Credits are what you pay with. Warehouses use them for as long as they run.'],
  ["Let's size it up", 'Move to a bigger warehouse. Each step up doubles the credits used per hour.'],
  ["We'll clone production", 'Make a working copy for testing, without storing all the data twice at the start.'],
]
ask = [
  'Who watches the credits, and what happens when we pass the budget?',
  'Do idle warehouses suspend themselves?',
  'Which teams have their own warehouse, and why?',
  'Who decides which roles can see sensitive data?',
]
+++

Snowflake is a service for storing and querying a company's data. There are no servers for your team to install or maintain.

Its main idea is that data and computing power are separate. The data sits in one place. Each team can use its own warehouse to work on it, so a heavy finance job doesn't slow down the sales dashboard.

## Why it matters to your plan

Cost follows use. A warehouse is billed by the second while it runs, with a one-minute minimum each time it starts. That makes spending part of the delivery conversation, and the plan needs someone who owns it from the first sprint.

Setup is rarely the long part. Leave time for agreeing who can see what, moving the data and checking that the numbers still match.
