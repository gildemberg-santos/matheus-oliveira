import { useEffect } from 'react'
import { SITE } from '@/constants/site'

type Props = { title?: string; description?: string }

export function SEO({ title, description = SITE.description }: Props) {
  const fullTitle = title ? `${SITE.name} — ${title}` : SITE.title
  useEffect(() => {
    document.title = fullTitle
    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.head.querySelector(selector) as HTMLMetaElement | null
      if (!el) {
        el = document.createElement('meta')
        const [k, v] = selector.includes('property=')
          ? ['property', selector.match(/property="([^"]+)"/)![1]]
          : ['name', selector.match(/name="([^"]+)"/)![1]]
        el.setAttribute(k, v)
        document.head.appendChild(el)
      }
      el.setAttribute(attr, value)
    }
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', fullTitle)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[name="twitter:title"]', 'content', fullTitle)
    setMeta('meta[name="twitter:description"]', 'content', description)
  }, [fullTitle, description])
  return null
}
