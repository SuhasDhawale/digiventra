import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center gap-6 px-5 pt-24 text-center">
      <p className="font-display text-8xl font-bold text-chrome md:text-9xl">404</p>
      <h1 className="font-display text-2xl font-bold uppercase md:text-3xl">This page took a detour</h1>
      <p className="max-w-md leading-relaxed text-muted-foreground">
        The page you are looking for has moved or no longer exists.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">
          Back home
        </Link>
        <Link href="/contact" className="rounded-full border border-border px-6 py-3 font-semibold hover:border-accent">
          Contact us
        </Link>
      </div>
    </section>
  )
}
