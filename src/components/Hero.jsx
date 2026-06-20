import {
  ArrowRight,
  XIcon,
  InstagramIcon,
  GlobeIcon,
  BoltIcon,
} from './icons'
import heroPortrait from '../assets/hero-portrait.jpg'

const PARTNERS = [
  'zantic',
  'BookStore',
  'Wager',
  'Wager',
  'Crona',
  'Mercury',
  'Crona',
]

const WE_DO = ['BRANDING', 'ART DIRECTION', 'MOTION']

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-glow relative overflow-hidden rounded-b-[34px] pb-14 pt-28 md:pb-20 md:pt-32"
    >
      {/* Portrait — orange duotone, faded to the left so the headline stays legible */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[66%]"
        style={{
          isolation: 'isolate',
          maskImage:
            'linear-gradient(90deg, transparent 0%, rgba(0,0,0,.35) 24%, #000 56%)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 0%, rgba(0,0,0,.35) 24%, #000 56%)',
        }}
      >
        {/* grayscale photo base */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroPortrait})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 15%',
            filter: 'grayscale(1) contrast(1.08) brightness(0.92)',
          }}
        />
        {/* duotone: highlights → warm orange */}
        <div
          className="absolute inset-0 mix-blend-multiply"
          style={{
            background:
              'linear-gradient(120deg, #ffd9a8 0%, #ff9a4d 45%, #e8631a 100%)',
          }}
        />
        {/* duotone: shadows → deep brown */}
        <div
          className="absolute inset-0 mix-blend-lighten"
          style={{ background: '#2a1003' }}
        />
      </div>
      {/* Warm wash that anchors the figure into the orange palette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#d9530f] via-[#c2470a]/25 to-transparent mix-blend-soft-light" />

      <div className="relative z-10 mx-auto grid max-w-[1180px] grid-cols-1 gap-10 px-6 md:grid-cols-12 md:px-10">
        {/* ── Left: headline ───────────────────────────── */}
        <div className="md:col-span-6 lg:col-span-6">
          <p className="mb-6 flex items-center gap-3 text-sm font-medium text-white/80">
            <span className="h-px w-8 bg-white/60" />
            Design Agency
          </p>

          <h1 className="font-display text-[clamp(3.2rem,7vw,6.2rem)] font-extrabold leading-[0.92] tracking-tight text-white text-balance">
            Building
            <br />
            brands that
            <br />
            stand out
          </h1>

          <p className="mt-7 max-w-md text-[15px] leading-relaxed text-white/75">
            Based in San Francisco, we&rsquo;re a digital products design &amp;
            development studio passionate about the creation of highly applicable
            digital experiences.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button className="group inline-flex items-center gap-2 rounded-full bg-orange px-8 py-4 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(255,110,30,0.7)] transition hover:bg-orange-bright">
              Start Now
            </button>
            <button className="group inline-flex items-center gap-2.5 rounded-full border border-white/35 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10">
              Learn More
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-ink transition group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>

          {/* Partners */}
          <div className="mt-16">
            <p className="text-xs font-medium uppercase tracking-wider text-white/55">
              Our Partners:
            </p>
            <div className="mt-5 grid max-w-md grid-cols-4 gap-x-6 gap-y-5 text-white/65">
              {PARTNERS.map((p, i) => (
                <div key={i} className="flex items-center gap-1.5 text-sm font-semibold">
                  <BoltIcon className="h-3.5 w-3.5 text-white/45" />
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right: we-do list + glass cards ──────────── */}
        <div className="md:col-span-6 lg:col-span-6">
          <div className="mb-8 flex flex-col items-start gap-1 text-right md:items-end">
            <span className="text-xs italic text-white/55">/we do</span>
            {WE_DO.map((w, i) => (
              <span
                key={w}
                className={
                  'font-display text-sm font-bold tracking-wide ' +
                  (i === 1 ? 'text-white' : 'text-white/45')
                }
              >
                {w}
              </span>
            ))}
          </div>

          <div className="ml-auto flex max-w-md flex-col gap-4">
            {/* Stat cards row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-3xl p-5">
                <p className="font-display text-3xl font-extrabold text-white">400+</p>
                <p className="mt-1 text-[11px] uppercase tracking-wide text-white/60">
                  Trusted Partner
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] text-white/55">
                  {['Ecanto', 'Crona', 'Wager', 'Mercury'].map((b) => (
                    <span key={b} className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                      {b}
                    </span>
                  ))}
                </div>
                <button className="mt-4 w-full rounded-full bg-white py-2.5 text-xs font-semibold text-ink transition hover:bg-cream">
                  Book a call
                </button>
              </div>

              <div
                className="relative overflow-hidden rounded-3xl p-5"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(216,83,15,.25), rgba(10,6,4,.78)), url(${heroPortrait})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <span className="text-[10px] uppercase tracking-wide text-white/70">
                  Ecanto Fest
                </span>
                <div className="absolute bottom-4 left-5">
                  <p className="font-display text-4xl font-extrabold text-white">230+</p>
                  <p className="text-[10px] text-white/70">
                    Projects successfully launched
                  </p>
                </div>
              </div>
            </div>

            {/* Contact by Email card */}
            <div className="glass rounded-3xl p-6">
              <h3 className="font-display text-xl font-bold text-white">
                Contact by Email
              </h3>
              <p className="mt-1 text-xs text-white/60">
                Enter your email and we will contact you by email
              </p>
              <div className="mt-4 flex items-center gap-2">
                <a
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full bg-orange text-white transition hover:bg-orange-bright"
                >
                  <XIcon className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white/80 transition hover:bg-white/25"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white/80 transition hover:bg-white/25"
                >
                  <GlobeIcon className="h-4 w-4" />
                </a>
              </div>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-4 flex items-center gap-2 rounded-full border border-white/20 bg-black/20 p-1.5 pl-5"
              >
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none"
                />
                <button
                  type="submit"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange text-white transition hover:bg-orange-bright"
                  aria-label="Submit email"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
