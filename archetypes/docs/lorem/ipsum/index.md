---
title: "{{ replace .Name "-" " " | title }}"
description: ""
summary: ""
date: {{ .Date }}
author: "" # a team member's slug or name, or a list of them; empty shows no author
lastmod: {{ .Date }}
draft: false
menu:
  {{ .Section }}:
    parent: "lorem"
    identifier: "{{ .Name }}-{{ delimit (shuffle (split (md5 .Name) "" )) "" }}"
# Order: weight (lowest first), then date (newest first), then title. 0 = no
# weight; 1 or more puts the page ahead of all unweighted ones.
weight: 100
toc: true
seo:
  title: "" # custom title (optional)
  description: "" # custom description (recommended)
  canonical: "" # custom canonical URL (optional)
  noindex: false # false (default) or true
---
