+++
date = '{{ .Date }}'
draft = true
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
description = 'One sentence on what the reader gets.'
topic = 'delivery'            # strategy, governance, platforms, ontology, management or delivery
stages = ['plan']             # any neighbouring stages: frame, plan, build, launch, run
readers = 'Programme managers'
takeaways = [
  'The first thing to remember.',
  'The second thing to remember.',
]
+++

Start with the problem.
