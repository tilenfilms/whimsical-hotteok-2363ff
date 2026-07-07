import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, CalendarDays, MapPin, Users } from 'lucide-react'
import type { ReactNode } from 'react'

export const Route = createFileRoute('/')({
  component: CampLandingPage,
})

function CampLandingPage() {
  return (
    <main className="min-h-screen bg-[#11110f] text-stone-50">
      <section className="relative isolate flex min-h-screen overflow-hidden">
        <img
          src="/camp-reference.png"
          alt="Calisthenics camp training session"
          className="absolute inset-0 h-full w-full object-cover opacity-44"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,12,10,.96)_0%,rgba(12,12,10,.70)_42%,rgba(12,12,10,.35)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#11110f] to-transparent" />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-6 py-7 sm:px-10 lg:px-12">
          <header className="flex items-center justify-between gap-5">
            <a href="/" className="text-lg font-black tracking-[0.28em] text-white sm:text-2xl">
              SHIDDA <span className="text-[#c8a45a]">CAMPS</span>
            </a>
            <a
              href="mailto:hello@shiddacamps.com?subject=Book%20the%20August%20Calisthenics%20Camp"
              className="book-button hidden sm:inline-flex"
            >
              Book now
            </a>
          </header>

          <div className="grid flex-1 items-center gap-10 py-14 lg:grid-cols-[1.04fr_.62fr]">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-3 rounded-full border border-[#c8a45a]/55 bg-stone-950/35 px-5 py-3 text-xs font-bold uppercase tracking-[0.28em] text-[#ecdcae] backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[#c8a45a]" />
                End of August
              </div>
              <h1 className="mt-8 text-5xl font-black leading-[0.94] tracking-normal text-white sm:text-7xl lg:text-8xl">
                Calisthenics Camp
              </h1>
              <p className="mt-7 max-w-2xl text-xl leading-8 text-stone-100/88 sm:text-2xl">
                A focused training weekend for a small group: skills, strength,
                recovery, and time with people who like to move.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="mailto:hello@shiddacamps.com?subject=Book%20the%20August%20Calisthenics%20Camp"
                  className="book-button"
                >
                  Book now <ArrowRight size={20} strokeWidth={2.4} />
                </a>
                <a href="#camp-info" className="secondary-button">
                  Camp info
                </a>
              </div>
            </div>

            <aside id="camp-info" className="info-panel">
              <p className="eyebrow">Next camp</p>
              <h2>Late August 2026</h2>
              <div className="mt-7 space-y-5">
                <InfoLine
                  icon={<CalendarDays size={21} />}
                  title="Format"
                  text="Small group calisthenics camp"
                />
                <InfoLine
                  icon={<MapPin size={21} />}
                  title="Location"
                  text="Details shared after booking"
                />
                <InfoLine
                  icon={<Users size={21} />}
                  title="Places"
                  text="Limited spots, first booked first confirmed"
                />
              </div>
              <div className="mt-8 rounded-md border border-white/12 bg-white/[0.06] p-5 text-sm leading-6 text-stone-200">
                Send us a booking request and we'll reply with the full details,
                schedule, and payment information.
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}

function InfoLine({
  icon,
  title,
  text,
}: {
  icon: ReactNode
  title: string
  text: string
}) {
  return (
    <div className="flex gap-4">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-[#c8a45a] text-[#11110f]">
        {icon}
      </div>
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#ecdcae]">
          {title}
        </p>
        <p className="mt-1 text-lg leading-6 text-white">{text}</p>
      </div>
    </div>
  )
}
