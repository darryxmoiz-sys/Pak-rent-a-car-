import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Sec from '@/components/Sec';
import CTA from '@/components/CTA';
import CarCard from '@/components/CarCard';
import Social from '@/components/Social';
import { Parallax, Counter, RoadCar } from '@/components/Motion';
import { waLink, TEL, ALL_DRIVER, reviews, cars, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/data';

const find = (s) => cars.find((c) => c.slug === s);
const cats = [['SUVs', 'toyota-land-cruiser-prado'], ['Luxury', 'mercedes-s-class'], ['Sedans', 'honda-civic-x'], ['Vans & Coasters', 'toyota-coaster-saloon-5c'], ['Pickups', 'toyota-hilux-revo']];
const why = [
  ['Clean, well-maintained cars', 'Customers keep mentioning spotless, new-model vehicles.'],
  ['Professional drivers', 'Polite, punctual and experienced on every route.'],
  ['On time, any hour', 'Call or WhatsApp 24 hours a day. We turn up when we say.'],
  ['Clear rates', 'Per-day rates with a driver. Call to confirm for your dates.'],
];
const how = ['Call or WhatsApp us', 'Pick your car and dates', 'Confirm the rate', 'Your driver arrives on time'];

export default function Home() {
  const featured = cars.filter((c) => c.featured);
  const alsoDo = [['/weddings', 'Weddings & events', 'Day (12 to 5) and night (6 to 10) slots. Wedding packages or car rent only.', find('limousine-white'), 'Wedding cars'], ['/tours', 'Tours & northern areas', 'Per seat trips, private vehicles and school trips to Naran, Hunza, Skardu and more.', find('toyota-hiace-grand-cabin'), 'Explore tours']];
  return (
    <>
      {/* HERO: photo on top on phones, split layout on desktop */}
      <section className="relative isolate overflow-hidden bg-night">
        <div className="fade-d absolute inset-y-0 right-0 -z-10 hidden w-[58%] md:block"><img src="/hero.jpg" alt="" className="h-full w-full object-cover" /></div>
        <div className="fade-m md:hidden"><Parallax className="h-[280px]" bg={<img src="/hero-mobile.jpg" alt="White Mercedes G Wagon for rent in Lahore" className="h-full w-full object-cover object-center" />} /></div>
        <div className="mx-auto max-w-6xl px-5 pb-14 md:py-32">
          <div className="-mt-10 max-w-xl md:mt-0">
            <Reveal delay={0.1}><p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-redhi sm:text-sm">Lahore &middot; 24-hour service</p></Reveal>
            <Reveal delay={0.2}><h1 className="h text-[2.75rem] sm:text-6xl md:text-7xl">Rent a car in Lahore. <span className="text-redhi">With a driver.</span></h1></Reveal>
            <Reveal delay={0.35}><p className="mt-4 max-w-md text-base text-white/75 sm:text-lg">Land Cruiser, Prado, Mercedes, Civic, Grand Cabin and Coaster. {ALL_DRIVER}.</p></Reveal>
            <Reveal delay={0.5} className="mt-7 grid grid-cols-2 gap-3 sm:flex">
              <Link href="/fleet" className="press shine rounded-md bg-red px-4 py-4 text-center font-semibold text-white sm:px-8">View fleet</Link>
              <a href={waLink('Hello PAK Rent A Car & Tours, I want to rent a car.')} target="_blank" rel="noreferrer" className="press shine rounded-md bg-[#25D366] px-4 py-4 text-center font-semibold text-ink sm:px-8">WhatsApp</a>
            </Reveal>
            <Reveal delay={0.6}><a href={TEL} className="mt-4 inline-block text-sm text-white/60 hover:text-redhi">or call us any time</a></Reveal>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="border-y border-white/10 bg-navy px-5 py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-4 text-center">
          {[[<Counter key="a" to={Number(GOOGLE_RATING)} dec={1} />, 'Google rating'], [<Counter key="b" to={GOOGLE_REVIEW_COUNT} suffix="+" />, 'Reviews'], ['24/7', 'Service']].map(([n, l]) => (
            <div key={l}><p className="h text-3xl text-redhi md:text-5xl">{n}</p><p className="mt-1 text-xs text-white/65 sm:text-sm">{l}</p></div>
          ))}
        </div>
      </section>

      {/* MAIN BUSINESS: rent by category */}
      <Sec tone="light" title="Rent the right car" intro="Pick a category, or see everything we have.">
        <div className="no-sb -mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-1 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
          {cats.map(([t, slug]) => { const c = find(slug); return (
            <Link key={t} href="/fleet" className="lift press group relative isolate flex h-40 w-[44%] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl p-4 text-white md:h-52 md:w-auto">
              <img src={c.images[0][0]} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-night/90 via-night/30 to-transparent" />
              <span className="h text-xl">{t}</span>
            </Link>); })}
        </div>
      </Sec>

      <Sec title="Our top picks" intro="Per-day rates with a driver. Rates can change with dates and route, so call to confirm.">
        <div className="no-sb -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {featured.map((c) => <div key={c.slug} className="w-[80%] shrink-0 snap-center sm:w-[340px] md:w-auto"><CarCard car={c} /></div>)}
        </div>
        <Link href="/fleet" className="press mt-8 inline-block rounded-md bg-red px-7 py-3 font-semibold text-white">See all {cars.length} vehicles</Link>
      </Sec>

      {/* PROBLEM -> SOLUTION */}
      <Sec tone="light" title="Renting a car should not be a gamble.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {why.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.06}><div className="lift h-full rounded-2xl border border-ink/10 bg-white p-6"><h3 className="h text-xl">{t}</h3><p className="mt-2 text-sm text-ink/70">{d}</p></div></Reveal>
          ))}
        </div>
      </Sec>

      <RoadCar />

      {/* SECONDARY SERVICES */}
      <Sec title="Also from PAK Rent A Car">
        <div className="grid gap-5 md:grid-cols-2">
          {alsoDo.map(([href, t, d, car, cta]) => (
            <Link key={href} href={href} className="lift group relative isolate flex min-h-[260px] flex-col justify-end overflow-hidden rounded-3xl p-6 text-white">
              <img src={car.images[0][0]} alt={car.images[0][1]} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/60 to-transparent" />
              <h3 className="h text-3xl">{t}</h3><p className="mt-1 max-w-sm text-sm text-white/80">{d}</p>
              <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-md bg-red px-5 py-3 text-sm font-semibold transition-all group-hover:gap-4">{cta} <span aria-hidden="true">&rarr;</span></span>
            </Link>
          ))}
        </div>
      </Sec>

      {/* HOW IT WORKS */}
      <Sec tone="light" title="How it works">
        <ol className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {how.map((t, i) => (
            <Reveal key={t} delay={i * 0.08}><li className="lift h-full list-none rounded-2xl border border-ink/10 bg-white p-5"><p className="h text-4xl text-red">0{i + 1}</p><p className="mt-2 text-sm font-semibold sm:text-base">{t}</p></li></Reveal>
          ))}
        </ol>
      </Sec>

      <Sec title={`Rated ${GOOGLE_RATING} on Google`} intro={`From ${GOOGLE_REVIEW_COUNT} customer reviews.`}>
        <div className="no-sb -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {reviews.slice(1, 4).map((r) => (
            <figure key={r.name} className="lift w-[82%] shrink-0 snap-center rounded-2xl border border-white/10 bg-navy p-5 md:w-auto">
              <p className="text-redhi" aria-label="5 out of 5 stars">★★★★★</p><blockquote className="mt-2 text-sm text-white/80">{r.text}</blockquote><figcaption className="mt-3 text-sm font-semibold">{r.name}</figcaption>
            </figure>
          ))}
        </div>
        <Link href="/reviews" className="mt-6 inline-block text-redhi hover:underline">Read more reviews &rarr;</Link>
      </Sec>

      <CTA />
      <section className="bg-night px-5 pb-16 text-center"><h2 className="h text-2xl">Follow us</h2><Social className="mt-5 justify-center" /></section>
    </>
  );
}
