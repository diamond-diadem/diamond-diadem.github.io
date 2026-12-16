---
title: "{{ replace .Name "-" " " | title }}"
description: ""
summary: ""
date: {{ .Date }}
author: "" # a team member's slug or name, or a list of them; empty shows no author
lastmod: {{ .Date }}
# Order: weight (lowest first), then date (newest first), then title. 0 = no
# weight; 1 or more puts the page ahead of all unweighted ones.
# Codes are listed by name whatever this says (see CONTRIBUTING, Page order).
weight: 0
draft: true
toc: true # false hides the contents sidebar (it is also hidden on pages without headings)
seo:
  title: "" # custom title (optional)
  description: "" # custom description (recommended)
  canonical: "" # custom canonical URL (optional)
  noindex: false # false (default) or true
---
