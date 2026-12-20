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
      JSX compiles to string concatenation, so no element tree is built. A 200 KiB page
      renders 2.3x faster than React and 1.6x faster than Preact, using half the memory.
    icon: ⚡

  - title: XSS caught before it ships
    details:
      kita-html check uses the TypeScript type checker to find strings rendered without
      escaping. In GitHub Actions, each finding is annotated on the pull request.
    icon: 🛡️

  - title: Async components and streaming
    details:
      A component can be an async function. Suspense sends the page with fallbacks first,
      then streams each part in as its data resolves.
    icon: 🔄

  - title: Made for HTML responses
    details:
      Server-rendered pages, HTMX partials, emails and static sites. Components are
      functions that return strings, with no hooks and nothing to hydrate.
    icon: 📦

  - title: Typed elements and attributes
    details:
      Elements and attributes are type checked and autocompleted. Opt-in types for HTMX,
      Alpine.js and Hotwire Turbo ship in the package.
    icon: 🎯

  - title: Works with any server
    details:
      The result is a string that any HTTP handler can send. Framework plugins set the
      content type, add the doctype and stream Suspense.
    icon: 🔌
---
