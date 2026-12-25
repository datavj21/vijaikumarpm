+++
date = '{{ .Date }}'
draft = true
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
description = 'One sentence on what links these pieces.'
topic = 'delivery'
stages = ['plan']
readers = 'Programme managers'
+++

Say why these pieces belong together.

{{ "{{< source title=\"Title of the piece\" by=\"Author or publisher\" url=\"https://example.com\" >}}" }}
Your own view, in your own words. Keep any quote to a sentence or two.
{{ "{{< /source >}}" }}
