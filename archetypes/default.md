+++
date = '{{ .Date }}'
draft = true
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
description = 'One sentence on what the reader gets.'
topic = 'delivery'            # strategy, governance, platforms, ontology, management or delivery
stages = ['plan']             # any neighbouring stages: frame, plan, build, launch, run
readers = 'Program managers'
short = [                     # shown at the top as "The short version", for busy leaders
  ['The problem', 'What goes wrong, in one or two sentences.'],
  ['What to do', 'Your answer, in one or two sentences.'],
  ['What to ask', 'The question a sponsor should put to the team.'],
]
# featured = true             # puts this article first on the home page. Use it on one article only.
+++

Start with the problem.
