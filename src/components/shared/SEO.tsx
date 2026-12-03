import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE } from '@/constants/site'
import { toAbsoluteUrl } from '@/utils/siteUrl'

type JsonLd = Record<string, unknown> | Array<Record<string, unknown>>

type Props = {
  title?: string
  description?: string
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  imageType?: string
  type?: 'website' | 'article' | 'profile'
  noindex?: boolean
  jsonLd?: JsonLd
}

const JSON_LD_ID = 'seo-jsonld'

function toCanonicalPath(pathname: string) {
  if (!pathname || pathname === '/') return '/'
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
}

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function removeMeta(selector: string) {
  document.head.querySelector(selector)?.remove()
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function upsertJsonLd(jsonLd?: JsonLd) {
  const existing = document.getElementById(JSON_LD_ID)
  if (!jsonLd) {
    existing?.remove()
    return
  }
  const el = (existing as HTMLScriptElement | null) ?? document.createElement('script')
  el.id = JSON_LD_ID
  el.type = 'application/ld+json'
  el.textContent = JSON.stringify(jsonLd)
  if (!existing) document.head.appendChild(el)
}

export function SEO({
  title,
  description = SITE.description,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  imageType,
  type = 'website',
  noindex = false,
  jsonLd,
}: Props) {
  const { pathname } = useLocation()
  const fullTitle = title ? `${SITE.name} — ${title}` : SITE.title
  const canonicalPath = toCanonicalPath(pathname)
  const canonicalUrl = toAbsoluteUrl(canonicalPath)
  const resolvedImage = image ?? SITE.ogImage
  const isDefaultImage = resolvedImage === SITE.ogImage
  const resolvedImageAlt = imageAlt ?? (isDefaultImage ? SITE.ogImageAlt : undefined)
  const resolvedImageWidth = imageWidth ?? (isDefaultImage ? SITE.ogImageWidth : undefined)
  const resolvedImageHeight = imageHeight ?? (isDefaultImage ? SITE.ogImageHeight : undefined)
  const resolvedImageType = imageType ?? (isDefaultImage ? SITE.ogImageType : undefined)
  const imageUrl = toAbsoluteUrl(resolvedImage)

  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    document.title = fullTitle
    document.documentElement.lang = SITE.lang

    upsertMeta('meta[name="description"]', 'name', 'description', description)
    upsertMeta('meta[name="author"]', 'name', 'author', SITE.name)
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE.name)
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', SITE.locale)
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type)
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description)
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl)
    if (resolvedImageAlt) {
      upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', resolvedImageAlt)
    } else {
      removeMeta('meta[property="og:image:alt"]')
    }
    if (resolvedImageWidth) {
      upsertMeta(
        'meta[property="og:image:width"]',
        'property',
        'og:image:width',
        String(resolvedImageWidth),
      )
    } else {
      removeMeta('meta[property="og:image:width"]')
    }
    if (resolvedImageHeight) {
      upsertMeta(
        'meta[property="og:image:height"]',
        'property',
        'og:image:height',
        String(resolvedImageHeight),
      )
    } else {
      removeMeta('meta[property="og:image:height"]')
    }
    if (resolvedImageType) {
      upsertMeta('meta[property="og:image:type"]', 'property', 'og:image:type', resolvedImageType)
    } else {
      removeMeta('meta[property="og:image:type"]')
    }
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl)
    if (resolvedImageAlt) {
      upsertMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', resolvedImageAlt)
    } else {
      removeMeta('meta[name="twitter:image:alt"]')
    }

    if (noindex) {
      upsertMeta('meta[name="robots"]', 'name', 'robots', 'noindex, nofollow')
    } else {
      removeMeta('meta[name="robots"]')
    }

    upsertLink('canonical', canonicalUrl)
    upsertJsonLd(jsonLdKey ? (JSON.parse(jsonLdKey) as JsonLd) : undefined)
  }, [
    canonicalUrl,
    description,
    fullTitle,
    imageUrl,
    jsonLdKey,
    noindex,
    resolvedImageAlt,
    resolvedImageHeight,
    resolvedImageType,
    resolvedImageWidth,
    type,
  ])

  return null
}
