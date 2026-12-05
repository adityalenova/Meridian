import teamDeskImg from '../assets/images/testimonial_team_desk_1796478443730.jpg';
import founderOfficeImg from '../assets/images/testimonial_founder_office_1796478444197.jpg';
import builderGlassImg from '../assets/images/testimonial_builder_glass_1796478444545.jpg';
import execWomanImg from '../assets/images/testimonial_exec_woman_1796479325961.jpg';
import opsEngineerImg from '../assets/images/testimonial_ops_engineer_1796479327544.jpg';

type TestimonialCard =
  | {
      id: string;
      variant: 'light-photo';
      quote: string;
      author: string;
      company: string;
      image: string;
      alt: string;
    }
  | {
      id: string;
      variant: 'full-bleed';
      quote: string;
      author: string;
      company: string;
      image: string;
      alt: string;
      objectPosition?: string;
    }
  | {
      id: string;
      variant: 'dark-quote';
      quote: string;
      author: string;
      company: string;
    }
  | {
      id: string;
      variant: 'dark-photo';
      quote: string;
      author: string;
      company: string;
      image: string;
      alt: string;
    };

const TESTIMONIAL_CARDS: TestimonialCard[] = [
  {
    id: 'kestrel-ops',
    variant: 'light-photo',
    quote: '“We found the holy grail of multi-venture automation across finance and ops.”',
    author: 'ARJUN & CLAIRE',
    company: 'KESTREL OPS',
    image: teamDeskImg,
    alt: 'Two venture operations leads collaborating over an automation workflow at a wooden desk',
  },
  {
    id: 'northstar-eng',
    variant: 'full-bleed',
    quote:
      '“Meridian’s connector fabric is mind-blowing. It feels like a Swiss army knife for venture ops.”',
    author: 'MARCUS WEBER',
    company: 'NORTHSTAR',
    image: founderOfficeImg,
    alt: 'Portrait of Marcus Weber, Engineering Lead, working in a modern glass office',
    objectPosition: 'object-center',
  },
  {
    id: 'courierly-quote',
    variant: 'dark-quote',
    quote:
      '“Meridian turns ‘I have an idea’ into ‘it’s running in production across our entities’ faster than anything else.”',
    author: 'DANIEL COSTA',
    company: 'COURIERLY',
  },
  {
    id: 'parcelpath-arch',
    variant: 'dark-photo',
    quote:
      '“Anything is possible with Meridian. Scoped governance lets every venture ship safely on day one.”',
    author: 'LIAM THORNE',
    company: 'PARCELPATH',
    image: builderGlassImg,
    alt: 'Portrait of Liam Thorne, Founding Systems Architect, smiling with a tablet outside modern architecture',
  },
  {
    id: 'veridian-vp',
    variant: 'full-bleed',
    quote:
      '“Month-end reconciliation dropped from three days to fourteen minutes with full CFO Slack sign-off.”',
    author: 'MEERA SHARMA',
    company: 'VERIDIAN HEALTH',
    image: execWomanImg,
    alt: 'Portrait of Meera Sharma, VP of Operations, standing in a sunlit architectural office',
    objectPosition: 'object-top',
  },
  {
    id: 'harbor-quote',
    variant: 'dark-quote',
    quote:
      '“Connecting Claude and internal SQL warehouses via Meridian MCP saved us six months of custom plumbing.”',
    author: 'HANNAH LINDQVIST',
    company: 'HARBOR LOGISTICS',
  },
  {
    id: 'solis-systems',
    variant: 'light-photo',
    quote:
      '“Every subsidiary builds its own tools now while security and spend limits stay effortlessly unified.”',
    author: 'KENJI TAKAHASHI',
    company: 'SOLIS VENTURES',
    image: opsEngineerImg,
    alt: 'Portrait of Kenji Takahashi, Systems Engineer, seated at an oak studio desk',
  },
];

function renderCard(card: TestimonialCard, keySuffix: string) {
  const key = `${card.id}-${keySuffix}`;

  if (card.variant === 'light-photo') {
    return (
      <article
        key={key}
        className="w-[310px] sm:w-[345px] h-[440px] shrink-0 rounded-[24px] bg-[#f2f2f0] p-5 flex flex-col justify-between border border-black/[0.05]"
      >
        <div>
          <div className="rounded-[16px] overflow-hidden aspect-[4/3] bg-gradient-to-br from-neutral-200 to-neutral-300">
            <img
              src={card.image}
              alt={card.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <blockquote className="mt-5 text-[18px] leading-[1.36] font-medium tracking-[-0.015em] text-[#141414]">
            {card.quote}
          </blockquote>
        </div>

        <footer className="pt-2 flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-[#525252]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f472b6] shrink-0" aria-hidden="true" />
          <span>
            {card.author} · {card.company}
          </span>
        </footer>
      </article>
    );
  }

  if (card.variant === 'full-bleed') {
    return (
      <article
        key={key}
        className="relative w-[310px] sm:w-[345px] h-[440px] shrink-0 rounded-[24px] overflow-hidden bg-gradient-to-br from-neutral-800 to-neutral-900 flex flex-col justify-end"
      >
        <img
          src={card.image}
          alt={card.alt}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover ${
            card.objectPosition ?? 'object-center'
          }`}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/48 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 p-6 flex flex-col justify-end h-full">
          <blockquote className="text-[18px] leading-[1.36] font-medium tracking-[-0.015em] text-white">
            {card.quote}
          </blockquote>
          <footer className="mt-5 flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-neutral-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f472b6] shrink-0" aria-hidden="true" />
            <span>
              {card.author} · {card.company}
            </span>
          </footer>
        </div>
      </article>
    );
  }

  if (card.variant === 'dark-quote') {
    return (
      <article
        key={key}
        className="w-[310px] sm:w-[345px] h-[440px] shrink-0 rounded-[24px] bg-[#2b2b2b] p-7 flex flex-col justify-between text-white"
      >
        <blockquote className="text-[22px] sm:text-[23px] leading-[1.3] font-medium tracking-[-0.02em] text-white">
          {card.quote}
        </blockquote>

        <footer className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-neutral-400">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f472b6] shrink-0" aria-hidden="true" />
          <span>
            {card.author} · {card.company}
          </span>
        </footer>
      </article>
    );
  }

  return (
    <article
      key={key}
      className="w-[310px] sm:w-[345px] h-[440px] shrink-0 rounded-[24px] bg-[#2b2b2b] p-5 flex flex-col justify-between text-white"
    >
      <div>
        <div className="rounded-[16px] overflow-hidden aspect-[4/3] bg-gradient-to-br from-neutral-700 to-neutral-800">
          <img
            src={card.image}
            alt={card.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <blockquote className="mt-5 text-[18px] leading-[1.36] font-medium tracking-[-0.015em] text-white">
          {card.quote}
        </blockquote>
      </div>

      <footer className="pt-2 flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-neutral-400">
        <span className="w-1.5 h-1.5 rounded-full bg-[#f472b6] shrink-0" aria-hidden="true" />
        <span>
          {card.author} · {card.company}
        </span>
      </footer>
    </article>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-white text-[#141414] py-20 sm:py-24 overflow-hidden border-t border-black/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[13px] font-medium text-[#737373]">Operator stories</div>
          <h2 className="mt-1.5 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#141414]">
            Trusted by builders across every venture
          </h2>
        </div>
        <p className="max-w-sm text-[14px] leading-[1.55] text-[#525252]">
          From finance reconciliation to incident triage, teams ship production software without bottlenecks.
        </p>
      </div>

      {/* Left-to-Right Seamless Marquee Carousel (pauses on hover) */}
      <div className="relative marquee-container">
        <div
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10"
          aria-hidden="true"
        />

        <div className="overflow-hidden">
          <div className="flex gap-5 w-max animate-testimonials-ltr px-2.5">
            {TESTIMONIAL_CARDS.map((card) => renderCard(card, 'a'))}
            {TESTIMONIAL_CARDS.map((card) => renderCard(card, 'b'))}
          </div>
        </div>
      </div>
    </section>
  );
}
