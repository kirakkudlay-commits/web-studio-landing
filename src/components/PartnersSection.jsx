import { GithubIcon, GridIcon, BoltIcon } from './icons'

function Bubble({ children, className = '' }) {
  return (
    <div
      className={
        'grid h-28 w-28 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#2a1810] to-[#120a06] text-center text-white ring-1 ring-white/10 transition duration-300 hover:from-orange/30 hover:ring-orange/40 md:h-32 md:w-32 ' +
        className
      }
    >
      {children}
    </div>
  )
}

export default function PartnersSection() {
  return (
    <section id="about" className="bg-ink px-6 pb-28 pt-10 md:px-10">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-16 lg:grid-cols-2">
        {/* Left — headline */}
        <div>
          <h2 className="font-display text-[clamp(3rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-white">
            Over <span className="text-orange">12</span>
            <br />
            years
          </h2>
          <p className="mt-6 text-xl text-white/55">become the partners</p>
        </div>

        {/* Right — honeycomb cluster of partner marks */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex justify-center">
            <Bubble>
              <GithubIcon className="h-9 w-9" />
            </Bubble>
          </div>
          <div className="flex justify-center gap-3">
            <Bubble>
              <GridIcon className="h-8 w-8" />
            </Bubble>
            <Bubble>
              <span className="font-display text-lg font-bold tracking-tight">archin</span>
            </Bubble>
          </div>
          <div className="flex justify-center gap-3">
            <Bubble>
              <span className="font-display text-lg font-bold tracking-tight">archin</span>
            </Bubble>
            <Bubble>
              <span className="font-display text-base italic">
                matthew
                <br />
                <span className="text-[10px] not-italic tracking-widest text-white/55">
                  CO.
                </span>
              </span>
            </Bubble>
            <Bubble>
              <span className="flex flex-col items-center gap-1">
                <BoltIcon className="h-5 w-5 text-orange" />
                <span className="text-[10px] font-bold leading-tight tracking-wider">
                  ZUMAR
                  <br />
                  CONS
                </span>
              </span>
            </Bubble>
          </div>
        </div>
      </div>
    </section>
  )
}
