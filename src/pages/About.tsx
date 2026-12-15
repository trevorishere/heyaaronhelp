import type { CSSProperties } from 'react';
import ButtonLink from '../components/ButtonLink';
import Layout from '../components/Layout';
import { display, prose } from '../styles';

const facts = [
  { label: 'Coaching since', value: '2010' },
  { label: 'Clients', value: '1,000+' },
  { label: 'Certifications', value: '10+' },
];

// Same logo files and proportions as the Featured in row on Home.
const featured = [
  { name: 'NPR', src: '/images/press-logo-npr.svg', w: 105, h: 36, opacity: 'opacity-55' },
  { name: 'Newsweek', src: '/images/press-logo-newsweek.png', w: 187, h: 30, opacity: 'opacity-50' },
  { name: 'HuffPost', src: '/images/press-logo-huffpost.svg', w: 206, h: 24, opacity: 'opacity-50' },
];

const sections = [
  {
    heading: 'The bottom line',
    paragraphs: [
      'After getting a bachelor’s in math and a brief failed stint as a professional poker player, I realized I needed to figure out what I actually liked to do. It turned out to be talking to people about what’s really going on with them.',
      'So in 2010 I got a life coaching certification from the Coaches Training Institute. Then I got a master’s in psychology from John F. Kennedy University. Since then I’ve earned more than ten coaching and post-grad therapy certifications, including a PCC credential from the ICF, NARM complex and developmental trauma therapy, ACT, CBT, couples training through Relational Life Therapy, the Couples Institute, and the Gottman Institute (although I honestly don’t think the Gottmans’ training is very good), and psychedelic guide training through the Congregation for Sacred Practices.',
      'Through one-on-one and one-on-two work, workshops, and corporate work, I’ve had over 1,000 clients and many thousands of hours of sessions under my belt. I’ve also been featured in some fun places like NPR, Newsweek, and HuffPost, and I’ve been on an assortment of podcasts, if you’re into that sort of thing.',
    ],
  },
  {
    heading: 'More about me',
    paragraphs: [
      'What’s important to know is that I both hate and love personal development. Too much of it is “leadership” and “business” coaches selling other coaches on how to become “leadership” and “business” coaches and sell “leadership” and “business” coaching to other coaches who have just gotten out of coaching school. Or scam artists implying they’ll solve all your problems in a 6-month, $12k “container.”',
      'But personal development and therapy and workshops and healing stuff are also amazing. It’s just tough that the best stuff for growing and healing is buried under woo-woo magick, dense academia, and self-responsibility bro culture. However, I can hang with woo, I love school, and I do jiu-jitsu like a lot of those bros. So what I do is somehow all of that (well, not the scam stuff) and none of it. Questioning why therapy and personal growth are the way they are — and wanting them to be fun and enjoyable — guides a lot of my practice and creations. I’m very curious about the future of healing and personal development, and fascinated by the intersection of entertainment, art, technology, and psychological practices.',
      'I love people. I love relationships. I love trying to figure out what’s most real. And I’m obsessed with the questions of what it means to be yourself and what it means to have a successful relationship, and the practice of trying to actually live them. Like a lot of existential questions, these seem self-evident, but in my opinion, they’re really not. This obsessive, delightful search guides most of my life.',
      'Outside of all this personal growth stuff, I’m 40 years old. I live in the Bay Area, CA. I’ve been very happily married for 12 years, although it got kinda hairy there after two kids. Those two kids are now 8 (Levon) and 10 (August), and I have a dog named Luna. I love reading, writing, golf (I was lucky enough to play low-level college golf), and jiu-jitsu. In fact, I coach the local elementary school jiu-jitsu classes through a nonprofit I created. I’m learning to be a personal trainer to mix the physical into my work. And although I’m a coach, I’m kind of actually a wannabe artist, and I love making stuff.',
    ],
  },
];

export default function About() {
  return (
    <Layout title="About — Hey Aaron Help">
      <section className="pt-10 pb-20 tablet:pt-16 tablet:pb-28 desktop:pt-24 desktop:pb-40">
        <div className="site-container flex max-w-[700px] flex-col items-center gap-10 tablet:gap-12 desktop:gap-16">
          <img
            src="/images/about-aaron-poker-chip.jpg"
            alt="Aaron Steinberg holding a poker chip"
            width={180}
            height={180}
            className="mt-3 size-[140px] rounded-full object-cover object-bottom tablet:size-40 desktop:size-[180px]"
          />
          <div className="flex flex-col gap-8 tablet:gap-10">
            <h1 className={`${display()} text-center`}>About Me</h1>
            {sections.map((s, si) => (
              <div key={s.heading} className="flex flex-col gap-3 tablet:gap-4">
                <h2 className="font-serif text-2xl leading-[1.25] text-ink-dark tablet:text-[28px]">{s.heading}</h2>
                <div className={prose}>
                  {s.paragraphs.map((p, pi) =>
                    si === 1 && pi === s.paragraphs.length - 1 ? (
                      // Second photo sits beside the last, most personal paragraph.
                      <div key={p.slice(0, 24)} className="flow-root">
                        <img
                          src="/images/about-aaron.png"
                          alt="Aaron Steinberg"
                          width={600}
                          height={600}
                          loading="lazy"
                          className="mx-auto mb-5 block w-[220px] rounded-3xl tablet:float-right tablet:mt-1.5 tablet:mb-3 tablet:ml-8 tablet:w-[240px]"
                        />
                        <p>{p}</p>
                      </div>
                    ) : (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ),
                  )}
                </div>
                {si === 0 && (
                  <div className="mt-4 flex flex-col gap-8 tablet:mt-6 tablet:gap-10">
                    <ul className="grid grid-cols-3 gap-3 tablet:gap-4">
                      {facts.map((f) => (
                        <li
                          key={f.label}
                          className="flex flex-col items-center rounded-2xl bg-ice-100 px-2 py-5 text-center tablet:py-7"
                        >
                          <span className="flex flex-1 items-end text-[11px] leading-[1.3] tracking-[0.08em] text-ink-muted uppercase tablet:text-xs">
                            {f.label}
                          </span>
                          <span className="mt-2 font-serif text-[30px] leading-none text-navy tablet:text-[40px]">
                            {f.value}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-col items-center gap-4">
                      <p className="font-serif text-sm leading-[1.4] text-black tablet:text-base">Featured in</p>
                      <ul className="flex items-center justify-center gap-6 mix-blend-multiply tablet:gap-12">
                        {featured.map((l) => (
                          <li key={l.name} className={l.opacity}>
                            <img
                              src={l.src}
                              alt={l.name}
                              className="h-[calc(var(--h)*0.45px)] w-[calc(var(--w)*0.45px)] tablet:h-[calc(var(--h)*0.6px)] tablet:w-[calc(var(--w)*0.6px)]"
                              style={{ '--w': l.w, '--h': l.h } as CSSProperties}
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <ButtonLink to="/contact">Book an Intro Call</ButtonLink>
        </div>
      </section>
    </Layout>
  );
}
