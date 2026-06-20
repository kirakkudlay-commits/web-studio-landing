import { GlobeIcon, XIcon, InstagramIcon } from './icons'

const STATS = [
  { value: '86+', label: 'Project Done' },
  { value: '98%', label: 'Successful Rating' },
  { value: '223m', label: 'Growth Net Worth' },
]

export default function StatsSection() {
  return (
    <section className="bg-ink px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1180px] rounded-[34px] bg-gradient-to-b from-[#1a0f08] to-[#0a0604] p-7 ring-1 ring-white/5 md:p-12">
        {/* Top row */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-7">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/8 text-white/80 ring-1 ring-white/10">
                <GlobeIcon className="h-5 w-5" />
              </span>
              <p className="max-w-[200px] text-sm leading-snug text-white/60">
                Hub support peoples from all over the world
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a className="grid h-9 w-9 place-items-center rounded-full bg-orange text-white" href="#">
                <XIcon className="h-3.5 w-3.5" />
              </a>
              <a className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/75" href="#">
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/75" href="#">
                <GlobeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <h2 className="max-w-xl font-display text-[clamp(1.6rem,2.8vw,2.5rem)] font-semibold leading-snug tracking-tight lg:text-right">
            <span className="text-white">We&rsquo;re a results-driven marketing agency passionate</span>{' '}
            <span className="text-white/45">
              about crafting impactful campaigns that growth for our clients
            </span>
          </h2>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3 md:mt-24">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-pixel text-6xl font-bold leading-none text-white md:text-7xl">
                {s.value}
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                {s.label}
              </div>
              <div className="mt-4 h-px w-full bg-gradient-to-r from-orange/60 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
