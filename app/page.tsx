import Image from "next/image";
import Link from "next/link";
import { BlurFade } from "@/components/ui/blur-fade";
import { TallyForm } from "@/components/tally-form";
import { works } from "@/content/works";

const experience = [
  {
    period: "2022 - Present",
    dateTime: "2022",
    company: "Samsung Electronics",
    role: "UX/UI Project Lead (PL) leading design alignment and driving final confirmations with major US telecom carriers and big tech partners like Google.",
  },
  {
    period: "2019 - 2022",
    dateTime: "2019/2022",
    company: "Samsung Electronics",
    role: "Senior Strategist / Designer leading CX strategy, brand visual communication, and visual design strategy.",
  },
  {
    period: "2014 - 2019",
    dateTime: "2014/2019",
    company: "Shinsegae",
    role: "Senior UI/UX Designer and Marketing Design Part Leader managing web/mobile UI/UX and brand experience design.",
  },
  {
    period: "2011 - 2014",
    dateTime: "2011/2014",
    company: "Shinsegae",
    role: "Junior Web / UI/UX Designer managing graphic design and daily design operations.",
  },
];

export default function Home() {
  return (
    <>
      <header className="bg-white/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10">
          <button
            type="button"
            aria-label="Open menu"
            className="flex flex-col gap-1.5 md:hidden"
          >
            <span className="block h-px w-5 bg-foreground" />
            <span className="block h-px w-5 bg-foreground" />
          </button>

          <nav
            aria-label="Primary"
            className="hidden flex-1 items-center justify-center gap-8 md:flex"
          >
            <a
              href="#hero"
              className="text-[11px] font-medium uppercase tracking-[0.25em] text-foreground"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted transition-colors hover:text-foreground"
            >
              About
            </a>
            <a
              href="#experience"
              className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted transition-colors hover:text-foreground"
            >
              Experience
            </a>
            <a
              href="#works"
              className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted transition-colors hover:text-foreground"
            >
              Works
            </a>
            <a
              href="#contact"
              className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted transition-colors hover:text-foreground"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-5">
            <a
              href="https://linkedin.com/in/haesoolee15/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
            <a
              href="mailto:mayhaesoolee@gmail.com"
              className="hidden text-[11px] font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground sm:inline"
            >
              Email
            </a>
          </div>
        </div>
      </header>

      <main className="flex flex-col">
        <section id="hero" className="relative w-full">
          <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
            <BlurFade delay={0} direction="down" duration={0.5}>
              <h1 className="font-serif text-5xl font-medium leading-[0.95] tracking-tight text-foreground md:text-7xl lg:text-8xl">
                Haeley Haesoo Lee
              </h1>
            </BlurFade>

            <div className="relative mt-12 md:mt-16">
              <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:items-end">
                <BlurFade
                  className="relative aspect-[4/5] w-full max-w-xs overflow-hidden md:max-w-sm"
                  delay={0.12}
                  direction="down"
                  duration={0.5}
                >
                  <Image
                    src="/images/hero-portrait.png"
                    alt="Abstract portrait illustration"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 384px"
                    priority
                  />
                </BlurFade>
                <BlurFade
                  className="aspect-[3/4] w-full bg-gradient-to-br from-neutral-300/80 via-neutral-400/80 to-neutral-500/80"
                  delay={0.18}
                  direction="down"
                  duration={0.5}
                >
                  <div aria-hidden className="h-full w-full" />
                </BlurFade>
              </div>

              <BlurFade
                className="relative mx-auto -mt-8 max-w-md border border-border/80 bg-white/90 p-8 shadow-sm backdrop-blur-sm md:absolute md:bottom-12 md:right-0 md:mx-0 md:-mt-0 md:max-w-sm md:translate-x-8"
                delay={0.24}
                direction="down"
                duration={0.5}
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted">
                  A little of my story
                </p>
                <p className="mt-4 font-serif text-2xl leading-snug text-foreground">
                  Welcome! Come for the heavy-hitting UX case studies, stay for
                  the story of a dedication to great teamwork and good energy.
                </p>
                <a
                  href="#works"
                  className="mt-6 inline-flex items-center gap-2 border border-foreground px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-white"
                >
                  View My Work
                  <span aria-hidden="true">→</span>
                </a>
              </BlurFade>
            </div>
          </div>
        </section>

        <section className="border-y border-border/80 px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-serif text-3xl leading-tight text-foreground md:text-5xl md:leading-tight">
              This is a space dedicated to elevating design through clarity,
              strategy, and visual language.
            </p>
          </div>
        </section>

        <section
          id="about"
          className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28"
        >
          <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
            <div>
              <BlurFade delay={0} direction="down" duration={0.5} inView>
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted">
                  About me
                </p>
              </BlurFade>
              <BlurFade delay={0.1} direction="down" duration={0.5} inView>
                <p className="mt-6 font-serif text-2xl leading-relaxed text-foreground md:text-3xl md:leading-relaxed">
                  Hi, I&apos;m a communication designer with 15 years of
                  experience crafting user-centric visual languages at global IT
                  companies.
                </p>
              </BlurFade>
            </div>

            <div className="space-y-6 text-sm leading-7 text-muted md:pt-10">
              <BlurFade delay={0.18} direction="down" duration={0.5} inView>
                <p>
                  My track record spans hands-on visual design, UX strategy, and
                  international partnership projects focused on consumer
                  experience.
                </p>
              </BlurFade>
              <BlurFade delay={0.26} direction="down" duration={0.5} inView>
                <p>
                  Currently, as a UX/UI Project Lead (PL), I collaborate with
                  major US telecom carriers and tech partners like Google to align
                  design deliverables and drive final confirmations.
                </p>
              </BlurFade>
            </div>
          </div>
        </section>

        <section
          id="experience"
          className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
        >
          <div className="flex flex-col gap-12 bg-foreground px-6 py-16 text-white md:gap-16 md:px-10 md:py-24">
            <div className="max-w-sm shrink-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/60">
                Behind the work
              </p>
              <p className="mt-6 font-serif text-2xl leading-snug text-white md:text-3xl md:leading-snug">
                Equal parts disciplined design strategy, global tech collaboration,
                and excellent office playlist energy.
              </p>
            </div>

            <div className="relative mx-auto aspect-[4/5] w-full max-w-[14rem] shrink-0 overflow-hidden md:mx-0 md:max-w-xs">
              <Image
                src="/images/behind-the-work.png"
                alt="Hamster with a camera standing in the snow"
                fill
                className="object-cover object-[center_75%]"
                sizes="(max-width: 768px) 56vw, 320px"
              />
            </div>
          </div>

          <div className="bg-white/70 px-6 py-16 backdrop-blur-sm md:px-10 md:py-24">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted">
              Experience
            </p>
            <ul className="mt-10 flex flex-col gap-10">
              {experience.map((item) => (
                <li
                  key={item.period}
                  className="border-b border-border pb-10 last:border-b-0 last:pb-0"
                >
                  <time
                    dateTime={item.dateTime}
                    className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted"
                  >
                    {item.period}
                  </time>
                  <p className="mt-3 font-serif text-2xl text-foreground">
                    {item.company}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="works"
          className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28"
        >
          <BlurFade delay={0} direction="down" duration={0.5} inView>
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted">
              Selected Works
            </p>
            <p className="mt-4 max-w-2xl font-serif text-3xl leading-tight text-foreground md:text-4xl">
              Case studies in UX strategy, product design, and brand systems.
            </p>
          </BlurFade>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
            {works.map((work, index) => (
              <BlurFade
                key={work.slug}
                delay={index * 0.1}
                direction="down"
                duration={0.5}
                inView
              >
                <Link href={`/works/${work.slug}`} className="group block">
                  <div className="overflow-hidden">
                    <Image
                      src={work.thumbnail.src}
                      alt={work.thumbnail.alt ?? work.title}
                      width={work.thumbnail.width}
                      height={work.thumbnail.height}
                      className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                    {work.category}
                  </p>
                  <p className="mt-1 font-serif text-xl text-foreground transition-colors group-hover:text-muted md:text-2xl">
                    {work.title}
                  </p>
                </Link>
              </BlurFade>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="border-t border-border/80 px-6 py-20 md:px-10 md:py-28"
        >
          <div className="mx-auto max-w-4xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted">
              Work request
            </p>
            <p className="mt-4 max-w-2xl font-serif text-3xl leading-tight text-foreground md:text-4xl">
              Looking to create brands, products, interfaces, or content?
              Let&apos;s connect.
            </p>

            <TallyForm />
          </div>
        </section>

        <footer className="border-t border-border/80 px-6 py-12 md:px-10">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="font-serif text-2xl text-foreground">
              Let&apos;s connect.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-8">
              <a
                href="mailto:mayhaesoolee@gmail.com"
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                mayhaesoolee@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/haesoolee15/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                linkedin.com/in/haesoolee15/
              </a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
