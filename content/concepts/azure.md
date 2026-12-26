+++
title = 'Azure data platform'
description = "Microsoft's cloud. For data work you'll mostly hear about Data Factory (moving data), Data Lake Storage (keeping it) and Fabric (the all-in-one option)."
layer = 'cloud'
weight = 10
source = ["Microsoft's overview of Fabric", 'https://learn.microsoft.com/en-us/fabric/fundamentals/microsoft-fabric-overview']
hear = [
  ['The pipeline is running', 'Data is being moved from one place to another, often by Data Factory.'],
  ["It's in the lake", 'The data is stored in Data Lake Storage. That says nothing about its quality.'],
  ["It's in OneLake", "The data is in Fabric's shared storage, where all the Fabric tools can use it."],
  ["We're waiting on access", "Someone has to grant permission. It's often a different team, with its own queue."],
]
ask = [
  'Are we building with separate services, with Fabric, or with a mix?',
  'Who in the client or IT team grants access, and how long does it take?',
  "Which source systems need a network connection we don't have yet?",
  'Who pays for the subscription after launch?',
]
+++

"Azure data platform" isn't one product. It's a set of Microsoft services that a team combines, so two Azure projects can look quite different.

- **Data Factory** moves data between systems.
- **Data Lake Storage** keeps the files.
- **Azure Databricks** or a data warehouse does the heavy processing.
- **Power BI** shows the results.

**Microsoft Fabric** brings these kinds of jobs together in one service, with one shared store called OneLake.

## Why it matters to your plan

The choice between separate services and Fabric affects skills, cost and support, so record it as a decision with an owner.

The early weeks often depend on people outside your team, for accounts, networks and security approvals. Put those requests in the plan first.
