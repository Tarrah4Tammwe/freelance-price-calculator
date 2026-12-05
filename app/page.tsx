import type { Metadata } from 'next'
import Calculator from './components/Calculator'
import HomeEditorial from './components/HomeEditorial'
import { seoConfig } from '@/config/seo.config'

export const metadata: Metadata = {
  alternates: { canonical: seoConfig.siteUrl },
  openGraph: { url: seoConfig.siteUrl },
}

export default function Home() {
  return (
    <>
      <Calculator />
      <HomeEditorial />
    </>
  )
}
