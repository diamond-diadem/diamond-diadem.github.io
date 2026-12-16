---
# Create with: hugo new content news/<slug>/index.en.md
# (then copy it to index.fr.md and translate). Put the card's picture in this
# folder as card.<ext> (or name a shared asset in cardImage).
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
description: "" # 110-160 characters; also the SEO text, so no seo: block
summary: "" # plain text for the card; " · " becomes a line break
eventDate: "" # free text, such as "November 24 to 26, 2025"
cardImage: "card.jpg" # bundle file, or a shared images/... asset
date: {{ .Date }} # publication date, newest first; a future date hides the post until then
author: "" # a team member's slug or name, or a list of them; empty shows no author
# Order: news are listed by date, newest first. 0 = no weight; 1 or more puts
# the post ahead of all unweighted ones, lowest first.
weight: 0
draft: true
toc: false # news pages have no contents sidebar
---
