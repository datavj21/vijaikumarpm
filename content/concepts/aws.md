+++
title = 'AWS'
description = "Amazon's cloud. For data work you'll mostly hear about S3 (storage), Glue (moving and preparing data) and Redshift (the warehouse)."
layer = 'cloud'
weight = 20
source = ["Amazon's overview of its analytics services", 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/analytics.html']
hear = [
  ["It's in the bucket", 'The files are in S3. Nobody has necessarily checked or organized them.'],
  ['The Glue job failed', "A step that moves or prepares data didn't finish."],
  ["We'll query it with Athena", 'We can look at the files in S3 directly, without loading them into a warehouse first.'],
  ["It's an IAM issue", 'A person or a system is missing a permission.'],
]
ask = [
  'Which of these services are we using, and who chose them?',
  'Who can open this bucket today?',
  'Which account and region will production run in?',
  'Who gets the bill, and who reviews it each month?',
]
+++

AWS is a large catalog of separate services. A data team picks a few and connects them.

- **S3** stores files of any kind.
- **Glue** finds, moves and prepares data.
- **Redshift** is a data warehouse for large-scale reporting.
- **Athena** queries files in S3 without a warehouse.
- **Lake Formation** controls who can use the data.

Snowflake and Databricks can also run on AWS, so "we're on AWS" doesn't tell you which data platform the team uses.

## Why it matters to your plan

Each service is another thing to set up, secure and support. Ask for a one-page picture of what is in scope, and keep it current. It helps you spot new services being added without a decision.

Permissions cause many small delays. Track them like any other dependency, with a name and a date.
