import { PageHero } from './page-hero'

export function LegalPage({
  title,
  href,
  updated,
  children,
}: {
  title: string
  href: string
  updated: string
  children: React.ReactNode
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} intro={`Last updated ${updated}`} crumbs={[{ name: title, href }]} />
      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="prose-site mx-auto max-w-3xl">{children}</div>
      </section>
    </>
  )
}
