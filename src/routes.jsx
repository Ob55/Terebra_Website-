import { Suspense, lazy, useState } from 'react'

// Every page is its own file to download, so a visitor only loads the page they open.
// Address -> file name in src/pages. prerender.js reads this list too.
export const pageFiles = {
  '/': 'Home',
  '/about': 'About',
  '/360-approach': 'ThreeSixty',
  '/land-restoration': 'LandRestoration',
  '/consultancy': 'Consultancy',
  '/knowledge-keepers': 'KnowledgeKeepers',
  '/our-brands': 'OurBrands',
  '/agriservices': 'AgriServices',
  '/botanicals': 'Botanicals',
  '/uzima': 'Uzima',
  '/shule': 'Shule',
  '/wellness': 'Wellness',
  '/shop': 'Shop',
  '/cart': 'Cart',
  '/checkout': 'Checkout',
  '/order': 'Order',
  '/contact': 'Contact',
  '/consultation': 'Consultation',
  '/privacy': 'Privacy',
  '/terms': 'Terms',
  '/credits': 'Credits',
  '*': 'NotFound',
}

// Impact is off for now: pages/Impact.jsx is kept for when figures are verified.
const files = import.meta.glob(['./pages/*.jsx', '!./pages/Impact.jsx'])

function page(name) {
  const load = files[`./pages/${name}.jsx`]
  const Lazy = lazy(load)
  let Loaded = null
  function Page() {
    // Chosen once per visit to the page: swapping later would reset what the visitor typed.
    const [View] = useState(() => Loaded || Lazy)
    // No Suspense around ready code: React may hydrate a boundary late and then throw its HTML away.
    if (View !== Lazy) return <View />
    return (
      <Suspense fallback={<div className="min-h-screen" />}>
        <View />
      </Suspense>
    )
  }
  Page.preload = () => load().then((m) => { Loaded = m.default })
  return Page
}

export const pages = Object.fromEntries(Object.entries(pageFiles).map(([path, name]) => [path, page(name)]))

/** Loads a page's code before the first render, so it matches the prerendered HTML. */
export const preloadPage = (pathname) => (pages[pathname.replace(/(.)\/+$/, '$1')] || pages['*']).preload()
export const preloadAll = () => Promise.all(Object.values(pages).map((p) => p.preload()))
