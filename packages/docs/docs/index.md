---
pageType: home
title: Kita Html
description:
  Fast server-side JSX runtime with compile-time XSS protection, async components, and
  Suspense streaming.
titleSuffix: Server-side JSX runtime

hero:
  name: Kita Html
  text: The fastest server-side JSX runtime
  tagline:
    JSX that compiles to plain HTML strings. <br/> Twice as fast as React, with half the
    memory.
  actions:
    - theme: brand
      text: Introduction
      link: /guide/introduction
    - theme: alt
      text: Quick start
      link: /guide/getting-started
    - theme: alt
      text: v5 is out · Migrate from v4
      link: /guide/reference/migrating-from-v4

features:
  - title: Fast, with half the memory
    details:
      JSX compiles to string concatenation, so no element tree is allocated. A 200 KiB
      page renders 1.6x faster than Preact and over 2x faster than React and HonoJsx, with
      half the memory.
    icon: ⚡

  - title: Compile-time XSS detection
    details:
      kita-html check uses the TypeScript 7.1 type checker to find unescaped strings in
      your JSX. It fails CI and lists every finding in the editor's problem panel.
    icon: 🛡️

  - title: Async components and streaming
    details:
      Components can be async functions. Suspense sends a fallback first and streams the
      content when its promise resolves.
    icon: 🔄

  - title: Built for HTML output
    details: Made for server-rendered pages, HTMX apps, email templates and static sites.
    icon: 📦

  - title: Full HTML type coverage
    details:
      Every HTML element and attribute is typed. HTMX, Alpine.js and Hotwire Turbo types
      ship in the package and load with a triple-slash directive.
    icon: 🎯

  - title: Works with any server
    details:
      The output is a string, so any server can send it. Official plugins cover Fastify,
      Express, H3 and Nitro.
    icon: 🔌
---
