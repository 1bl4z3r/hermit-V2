---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
slug: "{{ .File.ContentBaseName | urlize }}"
description: ""
keywords: []
date: {{ .Date }}
draft: true
comments: false
images: []
custom_css: []
custom_js: []
pin: false
print: false
robots: true
---
<!--
Use this archetype for non-blog pages such as:
- About
- Projects
- Uses
- Services
- Now
- Experience
- Contact
- Colophon
- FAQ

The goal is to provide a flexible structure rather than force every page
to follow the same format. Remove sections that do not apply.

## Introduction

Start with a short introduction that explains what this page is about.

Questions to consider:
- What is this page trying to communicate?
- Why should the reader care?
- What is the most important thing they should understand?

Write a concise introduction here.

## Context

Provide the background needed to understand the page.

Possible content:
- Your story
- The problem or motivation
- Relevant history
- Goals
- Philosophy

Explain the context here.

## Main Content

This is the primary section of the page.

Choose a structure that fits the subject:
- Headings
- Short paragraphs
- Lists
- Quotes
- Images
- Tables
- Code blocks
- Embedded content

### Section One

Write the first major section here.

### Section Two

Write the second major section here.

### Section Three

Add another section when useful.

## Key Points

Summarize the most important information.

Keep this section optional and focused on takeaways rather than
repeating the entire page.

- Key point one
- Key point two
- Key point three

## Details

Use this section for supporting information that does not belong
in the main narrative.

Examples:
- Technical details
- Tools used
- Methodology
- References
- Statistics
- Timeline
- Frequently asked questions

Add supporting details here.

## Resources

Link to useful external or internal resources.

Examples:
- Related pages
- GitHub repositories
- Documentation
- Articles
- Books
- References

- [Resource name](https://example.com)

## Frequently Asked Questions

Use this section when readers are likely to have recurring questions.
Remove it when it does not add value.

### Question One

Answer the question here.

### Question Two

Answer the question here.

## Call to Action

End with the most useful next step for the reader.

Examples:
- Explore a project
- Read another page
- Contact you
- View your work
- Follow a relevant link

Add a clear next step here.

## Notes

<!--
Optional author notes.

Things worth checking before publishing:

- [ ] The page has a clear purpose.
- [ ] The introduction explains why the page exists.
- [ ] The content is structured with meaningful headings.
- [ ] Unnecessary sections have been removed.
- [ ] Links have been checked.
- [ ] Images have useful alt text.
- [ ] The page does not contain placeholder text.
- [ ] The page has been proofread.
- [ ] The description/front matter accurately represents the page.
- [ ] The final section gives the reader a useful next step.
-->