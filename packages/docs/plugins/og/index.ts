import type { RspressPlugin } from '@rspress/core'
import path from 'node:path'
import pluginOg from 'rspress-plugin-og'

/**
 * Renders one Open Graph image per page with `rspress-plugin-og`.
 *
 * The plugin targets Rspress 1: it renders in `beforeBuild`, into the docs root. Rspress
 * 2 collects page data during the build, so that hook sees no pages and writes nothing.
 * This runs the same hook after the build, pointed at the output directory.
 */
export function pluginOgImages(domain: string): RspressPlugin {
  // The cast is needed because the plugin is typed against Rspress 1.
  const { beforeBuild, extendPageData, ...og } = pluginOg({
    domain,
    ogTemplate: path.join(__dirname, 'template.svg'),
    // Longer words are split mid-word. The longest title word is a 27 character package name.
    maxTitleSizePerLine: 28
  }) as unknown as Pick<
    RspressPlugin,
    'name' | 'config' | 'extendPageData' | 'beforeBuild'
  >

  if (!beforeBuild || !extendPageData) {
    throw new Error('rspress-plugin-og no longer renders in beforeBuild')
  }

  return {
    ...og,

    extendPageData(pageData, isProd) {
      const { pageType, titleSuffix } = pageData.frontmatter

      // The home page title repeats the wordmark of the template, so it shows the tagline.
      if (pageType === 'home' && typeof titleSuffix === 'string') {
        pageData = {
          ...pageData,
          frontmatter: { ...pageData.frontmatter, title: titleSuffix }
        }
      }

      return extendPageData(pageData, isProd)
    },

    afterBuild(config, isProd) {
      const root = path.resolve(config.outDir ?? 'doc_build')

      return beforeBuild({ ...config, root }, isProd)
    }
  }
}
