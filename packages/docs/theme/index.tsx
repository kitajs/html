import {
  HomeHero as BasicHomeHero,
  HomeLayout as BasicHomeLayout,
  PackageManagerTabs,
  type HomeHeroProps
} from '@rspress/core/theme-original'
import HeroInteractive from './components/HeroInteractive.js'
import './index.css'

// Custom home layout with package manager tabs
function HomeLayout() {
  return (
    <BasicHomeLayout
      afterHeroActions={
        <div
          className="rp-doc"
          style={{ width: '100%', maxWidth: 475, margin: '-1rem 0' }}
        >
          <PackageManagerTabs
            command={{
              npm: 'npm i @kitajs/html\nnpm i -D @kitajs/html-cli typescript',
              yarn: 'yarn add @kitajs/html\nyarn add -D @kitajs/html-cli typescript',
              pnpm: 'pnpm add @kitajs/html\npnpm add -D @kitajs/html-cli typescript',
              bun: 'bun add @kitajs/html\nbun add -d @kitajs/html-cli typescript'
            }}
          />
        </div>
      }
    />
  )
}

// Custom home hero with interactive component
const HomeHero = ({ image: _, ...otherProps }: HomeHeroProps) => {
  return <BasicHomeHero image={<HeroInteractive />} {...otherProps} />
}

// Export customizations
export * from '@rspress/core/theme-original'
export { HomeHero, HomeLayout }
