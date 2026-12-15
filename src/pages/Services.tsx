import { useState } from 'react';
import ButtonLink from '../components/ButtonLink';
import Layout from '../components/Layout';
import { asyncQuote, sessionsQuote, type Testimonial } from '../data/testimonials';
import { display, prose } from '../styles';

// Copy from the Site Copy doc (Services).

/* Group icons: Lucide (lucide.dev, ISC license), drawn inline so there's no icon package to install. */
const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className: 'size-5 tablet:size-[22px]',
  'aria-hidden': true,
} as const;

const areas: { group: string; icon: React.ReactNode; topics: string[] }[] = [
  {
    group: 'Behavior and emotions',
    // audio-waveform
    icon: (
      <svg {...iconProps}>
        <path d="M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2" />
      </svg>
    ),
    topics: ['Compulsive behavior', 'Getting out of loops', 'Emotional regulation', 'Anxiety & depression'],
  },
  {
    group: 'Relationships',
    // users
    icon: (
      <svg {...iconProps}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <path d="M16 3.128a4 4 0 0 1 0 7.744" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <circle cx="9" cy="7" r="4" />
      </svg>
    ),
    topics: ['Conflict & communication', 'Infidelity & rebuilding trust', 'Intimacy & connection', 'Relationships after kids'],
  },
  {
    group: 'Who you are',
    // fingerprint
    icon: (
      <svg {...iconProps}>
        <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
        <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
        <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
        <path d="M2 12a10 10 0 0 1 18-6" />
        <path d="M2 16h.01" />
        <path d="M21.8 16c.2-2 .131-5.354 0-6" />
        <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
        <path d="M8.65 22c.21-.66.45-1.32.57-2" />
        <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
      </svg>
    ),
    topics: ['Identity', 'Meaning & purpose', 'Self-worth & perfectionism', 'Honesty & vulnerability'],
  },
  {
    group: 'Work and ambition',
    // briefcase
    icon: (
      <svg {...iconProps}>
        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
      </svg>
    ),
    topics: ['Performance & success', 'Leadership', 'Work & career crises', 'Creativity'],
  },
];

const ways: { title: string; text: string }[] = [
  {
    title: 'Live sessions',
    text: 'These are meetings that are more like what you’re used to, on my metaphorical Zoom couch for an hour. It’s a chance to have my attention in real time with whatever’s actually happening in the moment. But I promise that we can make them feel more fun and lighthearted than you’re used to, while also making sure that we take the serious stuff seriously.',
  },
  {
    title: 'Async voice and video',
    text: 'My innovation is asynchronous voice and video work. On your own schedule, you send me voice or video messages with your questions and whatever you’re thinking, feeling, or musing about. I send back everything that comes up for me when I hear it. I’m not handing down commandments; we riff back and forth, and bit by bit, your life starts working better.',
  },
];

// Shown under the tiles, each beneath the way of working it speaks to.
const doctors: Testimonial[] = [sessionsQuote, asyncQuote];

const pricingNote =
  'It doesn’t matter if it’s live or asynchronous, however much time you utilize that is what you’re billed for.';
const pricing: { label: string; text: string }[] = [
  {
    label: 'Live',
    text: 'You can book as much or as little time as you want, but if you end up using less, you still pay the same as you booked.',
  },
  {
    label: 'Async',
    text: 'I’ll bill you for the aggregate of what it takes to listen and respond to your messages every week.',
  },
];

const philosophy: React.ReactNode[] = [
  <>
    I don’t love the idea that <em>sessions</em>
    {' have to be a laundry list of what’s going wrong and incessant problems to fix. That way, we tend to dread our sessions and stop wanting to keep going. I prefer to think of sessions, live or async, as an exploration. (Wait! Let me explain. Don’t click off the page 😛)'}
  </>,
  'Of course I’m here to help make things better. Most people don’t seek out help when everything is perfect. You can absolutely bring me the hard s#it. I’ll give you my opinion and the best practices from psych, spirituality, etc. It also helps to bring an intention, something you want to talk about, or something you want to change. But in my model, we’re going to see what happens as you turn toward yourself. That’s usually where the good stuff is.',
  'A lot of my work is based in a psychodynamic philosophy (jargon, I know, sorry), which means I believe the necessary doorways emerge when you’re guided toward them and make space for them, and that our brains and consciousness actually know how to evolve instinctively. (However, I can’t claim to know how that came to be.) This doesn’t mean I’m one of those people who think you have all the answers you need inside yourself. The whole point of hiring me is that I’ve spent a ton of time studying how people grow and heal.',
  'Whatever you bring, this isn’t going to be me asking you “And how does that make you feel?” over and over or making you endlessly “unpack” your past and your relationship with your parents (therapy cliché). It’s certainly also not going to be me telling you my five-point proprietary SYSTEM for solving all your problems in just three easy steps and $12,000 (coaching cliché). My knowledge and skills are most useful when we build off what you think and feel in the moment. Done this way, it becomes really fascinating and enjoyable, not something you have to drag yourself to.',
  'One of the most important things to me, personally and as a practitioner, is trying to face ourselves with humility and honesty, and searching for what’s most real inside and out. I think growth starts when we stop taking ourselves so seriously and inhabit that magical place between defensiveness and self-deprecation.',
  'In a certain way, I believe working on yourself is the process of living more and more in reality. There’s so much we don’t know about ourselves, other people, and the world. Instead of living in that uncertainty, we overlay our experiences with so many assumptions, filling in the blanks in poorly organized ways that then become “truth.” Growing and developing means questioning all of that: looking in the mirror at the ways we’re living in a fantasy world of exaggerated and overgeneralized negativity and positivity that keep us looping in the same habits and feeling torn and lost in the same ways. My goal is for both of us to live more and more in reality, which I believe leads to much greater freedom and well-being, which is kind of the whole point.',
];

// Same lift as the message bubbles on Home.
/** Navy pill like the other buttons, but allowed to wrap for long labels. */
// Framework PDF and podcast buttons: off until those exist.
const showResourceButtons = false;

const wrapButton =
  'inline-flex min-h-12 max-w-full cursor-default items-center justify-center rounded-full bg-navy px-7 py-3.5 text-center font-fraunces text-sm leading-[1.3] text-balance text-white tablet:min-h-14 tablet:px-9 tablet:text-base desktop:min-h-16 desktop:px-10 desktop:text-xl';

const lift = 'shadow-[0_12px_28px_-16px_rgba(18,60,88,0.45)]';

export default function Services() {
  const [philosophyOpen, setPhilosophyOpen] = useState(false);
  return (
    <Layout title="Services — Hey Aaron Help">
      {/* Title and what coaching is */}
      <section className="bg-paper pt-12 pb-15 tablet:pt-20 tablet:pb-24 desktop:pt-24 desktop:pb-30">
        <div className="site-container flex flex-col items-center">
          <h1 className="text-center font-serif text-[40px] leading-[1.1] text-ink tablet:text-[52px] desktop:text-[64px]">
            Services
          </h1>

          <div className="mt-10 w-full max-w-[700px] tablet:mt-14 desktop:mt-16">
            <h2 className={`${display()} text-center`}>What is coaching?</h2>
            <div className={`mt-5 tablet:mt-6 ${prose}`}>
              <p>
                One way to think about coaching is it’s a place to help you figure out what you want and get you closer
                to it, more efficiently, than you would get on your own.
              </p>
              <p>
                In practice, it’s a guided conversation that uses inquiry, feedback, education, and skill-building to
                help you get to know yourself better, learn better emotional regulation skills, and feel more agency in
                your life to close the gap between how you want to think, feel, and act, and what you end up doing in
                real time. You’ll also get the best practices and knowledge from all the fields I’ve studied, and the
                tools I’ve developed along the way.
              </p>
              <p>
                Historically, coaching asks, “Where are you now, and where do you want to go?” Whereas therapy asks,
                “Where are you now, and how did you get here?” I’m trained in both, but do not practice as a licensed
                therapist. I use a model that I’ve created and refined over the 16 years that I’ve been in this field.
              </p>
            </div>
            {/* Hidden until the framework handout and podcast exist (set showResourceButtons to true). */}
            {showResourceButtons && (
              <div className="mt-8 flex flex-col items-center gap-4 tablet:mt-10">
                <span className={wrapButton}>Download a PDF of My Framework for Free</span>
                <span className={wrapButton}>
                  Listen to My Podcast on How to Be a Client and Get the Most out of Coaching or Therapy Sessions
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* What we can work on */}
      <section className="bg-ice-100 pt-15 pb-15 tablet:py-20 desktop:py-24">
        <div className="site-container flex flex-col items-center">
          <h2 className={`${display()} text-center`}>What we can work on</h2>
          <div className="mt-8 grid w-full max-w-[640px] gap-4 tablet:mt-12 tablet:gap-5 desktop:max-w-[1200px] desktop:grid-cols-2">
            {areas.map((g) => (
              <div key={g.group} className={`rounded-[28px] bg-white px-5 py-6 tablet:px-6 tablet:py-7 ${lift}`}>
                <div className="flex items-center gap-3">
                  <span className="flex size-10 flex-none items-center justify-center rounded-full bg-ice-100 text-navy tablet:size-11">
                    {g.icon}
                  </span>
                  <h3 className="font-serif text-xl leading-[1.3] text-ink-dark tablet:text-2xl">{g.group}</h3>
                </div>
                <ul className="mt-4 grid gap-2 min-[540px]:grid-cols-2 tablet:mt-5">
                  {g.topics.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-ice-100 px-3 py-2 text-center text-[15px] leading-[1.3] whitespace-nowrap text-ink-dark"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How I do it: the two ways of working, then the two doctors who speak to them */}
      <section className="bg-ice-200 pt-15 pb-20 tablet:py-24 desktop:py-30">
        <div className="site-container flex flex-col items-center">
          <div className="w-full max-w-[700px]">
            <h2 className={`${display()} text-center`}>How I do it</h2>
          </div>
          {/* Two even lines from tablet up; a little wider and a hair smaller than the body text so it fits. */}
          <div className="mt-5 w-full max-w-[700px] tablet:mt-6 desktop:max-w-[840px]">
            <p className="text-[17px] leading-[1.6] font-light text-balance text-ink tablet:leading-[1.7] desktop:text-xl">
              This kind of work usually happens in recurring sessions, mostly just because that’s how it’s always been
              done. I haven’t totally broken from that, but I’ve added another option.
            </p>
            <p className="mt-3 text-[17px] leading-[1.6] font-semibold text-ink-dark tablet:mt-4 tablet:leading-[1.7] desktop:text-xl">
              So there are two ways to work with me:
            </p>
          </div>

          <div className="mt-6 grid w-full max-w-[1000px] gap-5 tablet:mt-8 tablet:grid-cols-2 tablet:gap-6">
            {ways.map((w) => (
              <div key={w.title} className={`rounded-[28px] bg-white px-6 py-7 tablet:px-9 tablet:py-10 ${lift}`}>
                <h3 className="font-serif text-2xl leading-[1.25] text-ink-dark tablet:text-[28px]">{w.title}</h3>
                <p className="mt-3 text-[17px] leading-[1.6] font-light text-ink tablet:mt-4 tablet:text-lg">{w.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid w-full max-w-[1000px] gap-8 tablet:mt-12 tablet:grid-cols-2 tablet:gap-6">
            {doctors.map((d) => (
              <figure key={d.name} className="m-0 flex gap-4 tablet:gap-5 tablet:px-2 desktop:px-4">
                {d.src && (
                  <img
                    src={d.src}
                    alt={d.name}
                    width={80}
                    height={80}
                    loading="lazy"
                    className="size-16 flex-none rounded-full object-cover tablet:size-20"
                  />
                )}
                {/* Name sits at the bottom so the two columns' names line up. */}
                <div className="flex flex-col">
                  <blockquote className="m-0 font-serif text-[17px] leading-[1.5] text-pretty text-ink-dark tablet:text-lg">
                    “{d.quote}”
                  </blockquote>
                  <figcaption className="mt-auto flex flex-col pt-3 font-sans">
                    <span className="text-base leading-[1.4] font-bold text-ink-dark">{d.name}</span>
                    {d.role && <span className="text-[15px] leading-[1.4] whitespace-pre-line text-ink">{d.role}</span>}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>

          <div className="mt-12 tablet:mt-14">
            <ButtonLink to="/contact">Get Started</ButtonLink>
          </div>
        </div>
      </section>

      {/* Pricing: one card, the rate up top and a row for each way of working */}
      <section className="bg-ice-100 pt-15 pb-15 tablet:py-20 desktop:py-24">
        <div className="site-container flex flex-col items-center">
          <h2 className={`${display()} text-center`}>Pricing</h2>
          <div
            className={`mt-8 w-full max-w-[760px] rounded-[28px] bg-white px-6 py-8 tablet:mt-10 tablet:px-12 tablet:py-10 ${lift}`}
          >
            <p className="text-center font-serif text-[48px] leading-none text-navy tablet:text-[60px]">
              $285<span className="ml-2 font-sans text-xl font-light text-ink tablet:text-2xl">/ hour</span>
            </p>
            <p className="mx-auto mt-4 max-w-[560px] text-center text-[17px] leading-[1.6] font-light text-balance text-ink tablet:text-lg">
              {pricingNote}
            </p>
            <dl className="mt-8 divide-y divide-ice-200 border-t border-ice-200">
              {pricing.map((row) => (
                <div key={row.label} className="grid gap-1 py-5 tablet:grid-cols-[110px_1fr] tablet:gap-6">
                  <dt className="font-serif text-xl text-ink-dark">{row.label}</dt>
                  <dd className="m-0 text-[17px] leading-[1.6] font-light text-ink tablet:text-lg">{row.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* My Practice Philosophy: the longer read */}
      <section className="bg-paper pt-15 pb-20 tablet:py-24 desktop:py-30">
        <div className="site-container max-w-[700px]">
          <h2 className={`${display()} text-center`}>My Practice Philosophy</h2>
          <div className={`mt-5 tablet:mt-6 ${prose}`}>
            {philosophy.slice(0, 2).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <blockquote className="my-2 border-l-4 border-navy pl-5 font-serif text-2xl leading-[1.35] text-pretty text-navy tablet:my-4 tablet:pl-7 tablet:text-[30px] desktop:text-[34px]">
              This isn’t “And how does that make you feel?” over and over. It’s also not a <span className="whitespace-nowrap">five-point</span> proprietary SYSTEM in three easy steps for $12,000.
            </blockquote>
            <div id="philosophy-more" className={philosophyOpen ? prose : 'hidden'}>
              {philosophy.slice(2).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          {!philosophyOpen && (
            <div className="mt-8 flex justify-center tablet:mt-10">
              <button
                type="button"
                aria-expanded={false}
                aria-controls="philosophy-more"
                onClick={() => setPhilosophyOpen(true)}
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-navy px-7 font-fraunces text-sm leading-none text-navy transition-colors hover:bg-navy hover:text-white tablet:h-14 tablet:px-9 tablet:text-base"
              >
                Keep reading
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 tablet:size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
