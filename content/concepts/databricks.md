+++
title = 'Databricks'
description = "One platform for data engineering, analytics and AI, running on top of storage in your own cloud account."
layer = 'platform'
weight = 20
source = ["Databricks' list of components", 'https://docs.databricks.com/aws/en/getting-started/concepts']
hear = [
  ["It's in a notebook", 'The code sits in a shared document that mixes code, notes and charts. Ask whether it runs on a schedule yet.'],
  ['The job failed', "A scheduled run didn't finish, so the data that depends on it may be out of date."],
  ['The cluster is still up', 'Computing power is switched on, and probably costing money.'],
  ["We'll manage it in Unity Catalog", 'Access and data history will be controlled in one place.'],
]
ask = [
  'What still runs by hand from a notebook?',
  'Who gets the alert when a job fails overnight?',
  'Are development and production kept apart?',
  'Who approves access in Unity Catalog?',
]
+++

Databricks is a shared workplace for data engineers, analysts and data scientists. They can prepare data, query it and build AI models without moving between products.

You'll hear it called a **lakehouse**. A data lake holds any kind of data cheaply. A data warehouse holds organized data for reporting. A lakehouse aims to do both in one place.

## Why it matters to your plan

A notebook that works in a demo isn't a finished product. It still needs testing, scheduling, monitoring and someone to support it. Plan that work as its own line, or "nearly done" will last for weeks.

Several teams share the platform, so agree early on who owns which data and who pays for which work.
