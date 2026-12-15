import { Fragment } from 'react';
import ButtonLink from '../components/ButtonLink';
import Layout from '../components/Layout';
import { display, prose } from '../styles';

type Snap = { src: string; alt: string; w: number; h: number };

// Casual photos, scattered down the page as tilted snapshots.
const snapshots: Snap[][] = [
  [
    { src: '/images/about-golf-coast.jpg', alt: 'Aaron on a golf course by the ocean', w: 1000, h: 1000 },
    { src: '/images/about-jiu-jitsu-class.jpg', alt: 'Aaron with his jiu-jitsu class', w: 1000, h: 562 },
    { src: '/images/about-tie-dye.jpg', alt: 'Aaron with his wife', w: 750, h: 1000 },
  ],
  [
    { src: '/images/about-family-illusions.jpg', alt: 'Aaron and his family at the Museum of Illusions', w: 800, h: 1000 },
    { src: '/images/about-golf-friends.jpg', alt: 'Aaron golfing with friends', w: 1000, h: 750 },
    { src: '/images/about-belt-promotion.jpg', alt: 'Aaron at a kids’ jiu-jitsu belt promotion', w: 1000, h: 750 },
  ],
  [
    { src: '/images/about-sons-ocean.jpg', alt: 'Aaron and his sons by the ocean', w: 1000, h: 750 },
    { src: '/images/about-officiating.jpg', alt: 'Aaron officiating a wedding', w: 1000, h: 667 },
    { src: '/images/about-jiu-jitsu-medal.jpg', alt: 'Aaron and his son with a jiu-jitsu medal', w: 750, h: 1000 },
  ],
];

const tilts = ['-rotate-3', 'rotate-2 tablet:translate-y-6', '-rotate-1 tablet:-translate-y-2'];

function Snapshots({ photos }: { photos: Snap[] }) {
  return (
    <div className="my-2 grid grid-cols-2 items-center gap-x-3 gap-y-5 tablet:my-6 tablet:flex tablet:justify-center desktop:-mx-36">
      {photos.map((p, i) => (
        <figure
          key={p.src}
          className={`relative rounded-md bg-white p-1.5 shadow-[0_10px_30px_-8px_rgba(18,60,88,0.35)] transition-transform duration-300 hover:z-10 hover:scale-[1.04] hover:rotate-0 tablet:-mx-2 tablet:w-[36%] tablet:p-2 ${tilts[i % tilts.length]} ${i === 2 ? 'col-span-2 mx-auto w-2/3' : ''}`}
        >
          <img
            src={p.src}
            alt={p.alt}
            width={p.w}
            height={p.h}
            loading="lazy"
            className="block h-auto w-full rounded-[3px]"
          />
        </figure>
      ))}
    </div>
  );
}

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
      'Outside of all this personal growth stuff, I’m 40 years old. I live in the Bay Area, CA. I’ve been very happily married for 12 years, although it got kinda hairy there after two kids. Those two kids are now 8 (Levon) and 10 (August), and I have a dog named Luna. I love reading, writing, golf (I was lucky enough to play low-level college golf), and jiu-jitsu. In fact, I coach the local elementary school jiu-jitsu classes through a nonprofit I created. One of my favorite things in the world is officiating weddings, and I’ve been lucky enough to do 10. I’m also learning to be a personal trainer to mix the physical into my work. And although I’m a coach, I’m kind of actually a wannabe artist, and I love making stuff.',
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
                  {s.paragraphs.map((p, pi) => (
                    <Fragment key={p.slice(0, 24)}>
                      <p>{p}</p>
                      {/* About me: snapshots after the second paragraph and at the end */}
                      {si === 1 && pi === 1 && <Snapshots photos={snapshots[1]} />}
                      {si === 1 && pi === s.paragraphs.length - 1 && <Snapshots photos={snapshots[2]} />}
                    </Fragment>
                  ))}
                  {si === 0 && <Snapshots photos={snapshots[0]} />}
                </div>
              </div>
            ))}
          </div>
          <ButtonLink to="/contact">Book an Intro Call</ButtonLink>
        </div>
      </section>
    </Layout>
  );
}
