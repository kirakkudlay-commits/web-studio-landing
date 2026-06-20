import { Logo, XIcon, InstagramIcon, GlobeIcon, Expand } from './icons'

const LINKS = ['Home', 'Services', 'Works', 'About', 'Contact']

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav className="mx-auto flex max-w-[1180px] items-center justify-between px-6 py-6 md:px-10 md:py-7">
        {/* Left — primary links */}
        <ul className="hidden items-center gap-7 text-[13px] font-medium text-white/85 md:flex">
          {LINKS.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="transition-colors duration-200 hover:text-white"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Centre — logo mark */}
        <a href="#home" className="absolute left-1/2 -translate-x-1/2 text-white/90">
          <Logo className="h-9 w-9" />
        </a>

        {/* Right — socials + menu */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            {[XIcon, InstagramIcon, GlobeIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white/80 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/20 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <button className="flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-ink transition hover:bg-cream">
            Menu
            <Expand className="h-3.5 w-3.5" />
          </button>
        </div>
      </nav>
    </header>
  )
}
