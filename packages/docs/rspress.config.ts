import createTsHtmlPlugin from '@kitajs/ts-html-plugin'
import { pluginSass } from '@rsbuild/plugin-sass'
import { defineConfig, type UserConfig } from '@rspress/core'
import { pluginClientRedirects } from '@rspress/plugin-client-redirects'
import { pluginSitemap } from '@rspress/plugin-sitemap'
import { pluginTwoslash } from '@rspress/plugin-twoslash'
import { pluginTypeDoc, PluginTypeDocOptions } from '@rspress/plugin-typedoc'
import {
  transformerMetaHighlight,
  transformerNotationDiff,
  transformerNotationErrorLevel,
  transformerNotationFocus,
  transformerNotationHighlight,
  transformerRemoveNotationEscape,
  transformerRenderIndentGuides
} from '@shikijs/transformers'
import path from 'node:path'
import { pluginOpenGraph } from 'rsbuild-plugin-open-graph'
import pluginFileTree from 'rspress-plugin-file-tree'
import pluginOg from 'rspress-plugin-og'
import readingTime from 'rspress-plugin-reading-time'
import ts from 'typescript'
import { remarkKitaPlugin } from './plugins/kita/remarkPlugin'

/**
 * Shared TypeDoc setup for compact, public-only API docs. `name` is the title of the
 * generated index page, which is also how the page is listed in llms.txt.
 */
function configureTypeDoc(name: string, publicPath: string, tsconfig?: string) {
  return (app: Parameters<Exclude<PluginTypeDocOptions['setup'], undefined>>[0]) => {
    if (tsconfig) {
      app.options.setValue('tsconfig', tsconfig)
    }
    app.options.setValue('name', name)
    app.options.setValue('excludeInternal', true)
    app.options.setValue('excludePrivate', true)
    app.options.setValue('excludeProtected', true)
    app.options.setValue('hidePageHeader', true)
    app.options.setValue('hideBreadcrumbs', true)
    app.options.setValue('useCodeBlocks', true)
    app.options.setValue('flattenOutputFiles', true)
    app.options.setValue('mergeReadme', true)
    app.options.setValue('readme', 'none')
    app.options.setValue('formatWithPrettier', true)
    app.options.setValue('publicPath', publicPath)
  }
}

/** Creates a renamed pluginTypeDoc instance to allow multiple registrations. */
function namedTypeDoc(name: string, options: Parameters<typeof pluginTypeDoc>[0]) {
  const plugin = pluginTypeDoc(options)
  return { ...plugin, name }
}

// Allow hostname override via env var
const DOCS_HOSTNAME = process.env.DOCS_HOSTNAME || 'html.kitajs.org'
const DOCS_URL = `https://${DOCS_HOSTNAME}`

export default defineConfig({
  title: 'Kita Html',
  description: 'Fast and type safe HTML templates using TypeScript',
  lang: 'en',
  icon: 'https://kitajs.org/doug-head-glasses.svg',
  outDir: 'dist',
  logo: {
    dark: 'https://kitajs.org/kita-horizontal-white.svg',
    light: 'https://kitajs.org/kita-horizontal-black.svg'
  },

  plugins: [
    readingTime(),
    pluginTwoslash({
      twoslashOptions: {
        compilerOptions: {
          // Twoslash still uses baseUrl, need to wait for a ts6 ready release to remove this flag.
          ignoreDeprecations: '6.0',
          jsx: ts.JsxEmit.ReactJSX,
          jsxImportSource: '@kitajs/html'
        },
        tsModule: {
          ...ts,
          createLanguageService(host, registry, syntaxOnlyOrLanguageServiceMode) {
            // Disables URL docs in ts-html-plugin error messages since this is already the docs site.
            process.env.INTERNAL_DISABLE_URL_DOCS = 'true'

            return createTsHtmlPlugin({ typescript: ts }).create({
              languageService: ts.createLanguageService(
                host,
                registry,
                syntaxOnlyOrLanguageServiceMode
              )
            })
          }
        }
      }
    }),
    pluginSitemap({
      siteUrl: DOCS_URL
    }),
    pluginFileTree(),
    pluginOg({
      domain: DOCS_URL
    }),
    namedTypeDoc('typedoc-html', {
      entryPoints: [
        path.join(__dirname, '../html/src/index.ts'),
        path.join(__dirname, '../html/src/jsx-runtime.ts'),
        path.join(__dirname, '../html/src/suspense.ts'),
        path.join(__dirname, '../html/src/error-boundary.ts')
      ],
      outDir: 'api/html',
      setup: configureTypeDoc(
        '@kitajs/html',
        '/api/html/',
        path.join(__dirname, 'tsconfig.typedoc.json')
      )
    }),
    namedTypeDoc('typedoc-fastify', {
      entryPoints: [path.join(__dirname, '../fastify-html-plugin/src/index.ts')],
      outDir: 'api/fastify',
      setup: configureTypeDoc('@kitajs/fastify-html-plugin', '/api/fastify/')
    }),
    namedTypeDoc('typedoc-express', {
      entryPoints: [path.join(__dirname, '../express-html-plugin/src/index.ts')],
      outDir: 'api/express',
      setup: configureTypeDoc('@kitajs/express-html-plugin', '/api/express/')
    }),
    namedTypeDoc('typedoc-h3', {
      entryPoints: [path.join(__dirname, '../h3-html-plugin/src/index.ts')],
      outDir: 'api/h3',
      setup: configureTypeDoc('@kitajs/h3-html-plugin', '/api/h3/')
    }),
    namedTypeDoc('typedoc-nitro', {
      entryPoints: [path.join(__dirname, '../nitro-html-plugin/src/index.ts')],
      outDir: 'api/nitro',
      setup: configureTypeDoc('@kitajs/nitro-html-plugin', '/api/nitro/')
    }),
    pluginClientRedirects({
      redirects: [
        {
          from: /^\/TS88601$/i.source,
          to: '/guide/xss/error-codes#ts88601'
        },
        {
          from: /^\/TS88602$/i.source,
          to: '/guide/xss/error-codes#ts88602'
        },
        {
          from: /^\/TS88603$/i.source,
          to: '/guide/xss/error-codes#ts88603'
        },
        {
          from: /^\/TS88604$/i.source,
          to: '/guide/xss/error-codes#ts88604'
        },
        {
          from: /^\/packages\/html$/i.source,
          to: '/guide/introduction'
        },
        {
          from: /^\/packages\/ts-html-plugin$/i.source,
          to: '/guide/xss/error-codes'
        },
        {
          from: /^\/packages\/fastify-html-plugin$/i.source,
          to: '/integrations/frameworks/fastify'
        },
        {
          from: /^\/packages\/h3-html-plugin$/i.source,
          to: '/integrations/frameworks/h3'
        },
        {
          from: /^\/packages\/nitro-html-plugin$/i.source,
          to: '/integrations/frameworks/nitro'
        }
      ]
    })
  ],

  builderConfig: {
    html: {
      // Privacy-friendly analytics by Plausible
      // https://metrics.arthur.one/html.kitajs.org
      tags: [
        {
          tag: 'script',
          attrs: {
            async: true,
            src: 'https://metrics.arthur.one/js/pa-AKhE0bhhuBYoXQ-4fvapz.js'
          }
        },
        {
          tag: 'script',
          children: `window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()`
        }
      ]
    },
    plugins: [
      pluginSass(),
      pluginOpenGraph({
        title: 'Kita Html',
        description: 'Fast and type safe HTML templates using TypeScript',
        url: DOCS_URL,
        twitter: {
          site: '@kitajs',
          card: 'summary_large_image'
        }
      })
    ]
  },

  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/kitajs/html'
      },
      {
        icon: 'npm',
        mode: 'link',
        content: 'https://npmjs.com/package/@kitajs/html'
      },
      {
        icon: 'discord',
        mode: 'link',
        content: 'https://kitajs.org/discord'
      }
    ],
    footer: {
      message:
        'Created in the beautiful mountains of Domingos Martins 🇧🇷<br/>Released under the MIT License.'
    },
    lastUpdated: true,
    editLink: {
      docRepoBaseUrl: 'https://github.com/kitajs/html/tree/master/packages/docs/docs'
    }
  },

  markdown: {
    remarkPlugins: [remarkKitaPlugin],
    shiki: {
      transformers: [
        transformerNotationDiff(),
        transformerNotationErrorLevel(),
        transformerNotationHighlight(),
        transformerNotationFocus(),
        transformerNotationHighlight(),
        transformerRemoveNotationEscape(),
        transformerMetaHighlight(),
        transformerRenderIndentGuides()
      ]
    }
  },

  route: {
    cleanUrls: true
  },

  // Enable LLM-friendly documentation export
  llms: true
} satisfies UserConfig)
