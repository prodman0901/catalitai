import { Seo } from '../components/Seo'
import { NOT_FOUND_META } from '../config/seo'
import { Button } from '../components/ui'

export default function NotFound() {
  return (
    <section className="noise relative flex min-h-[100svh] items-center overflow-hidden bg-midnight-900">
      <Seo meta={NOT_FOUND_META} noindex />
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="container-x relative py-32 text-center">
        <p className="eyebrow text-volt-300">Error 404</p>
        <h1 className="mt-4 font-display text-7xl font-semibold text-gradient sm:text-9xl">Lost signal.</h1>
        <p className="mx-auto mt-5 max-w-md text-white/65">The page you were looking for does not exist or has moved.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="primary">Back to Home</Button>
          <Button to="/contact" variant="ghost-dark">Get in Touch</Button>
        </div>
      </div>
    </section>
  )
}
