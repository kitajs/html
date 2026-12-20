---
pageType: home
title: Kita Html
description:
  Fast server-side JSX runtime with compile-time XSS protection, async components, and
  Suspense streaming.
titleSuffix: Server-side JSX runtime

hero:
  badge:
    text: v5 is out. Migrate from v4
    link: /guide/reference/migrating-from-v4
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

features:
  - title: Fast, with half the memory
    details:
      Renders 2.3x faster than React and 1.6x faster than Preact, with no virtual DOM.
    icon: ⚡

  - title: XSS caught before it ships
    details:
      kita-html check finds unescaped strings with the TypeScript type checker and
      annotates pull requests.
    icon: 🛡️

  - title: Async components and streaming
    details: Components can be async. Suspense streams each part as its data resolves.
    icon: 🔄

  - title: Made for HTML responses
    details:
      Server-rendered pages, HTMX partials, emails and static sites, with nothing to
      hydrate.
    icon: 📦

  - title: Typed elements and attributes
    details:
      Autocomplete and type checking, with opt-in types for HTMX, Alpine.js and Hotwire
      Turbo.
    icon: 🎯

  - title: Works with any server
    details:
      Any HTTP handler can send the string. Framework plugins add the doctype and Suspense
      streaming.
    icon: 🔌
---
