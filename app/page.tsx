import { Hero } from '@/components/home/hero'
import { Intro } from '@/components/home/intro'
import { ServicesGrid } from '@/components/home/services-grid'
import { WhyUs } from '@/components/home/why-us'
import { Process } from '@/components/home/process'
import { FeaturedWork } from '@/components/home/featured-work'
import { GrowthSimulator } from '@/components/home/growth-simulator'
import { BlogPreview } from '@/components/home/blog-preview'
import { CtaBand } from '@/components/site/cta-band'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesGrid />
      <WhyUs />
      <Process />
      <FeaturedWork />
      <GrowthSimulator />
      <BlogPreview />
      <CtaBand />
    </>
  )
}
